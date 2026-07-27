/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { onValue, ref, runTransaction } from 'firebase/database';
import Header from './components/Header';
import VoteForm from './components/VoteForm';
import Stats from './components/Stats';
import VoteList from './components/VoteList';
import DiaperSupport from './components/DiaperSupport';
import Footer from './components/Footer';
import { Vote, VoteOption } from './types';
import { database } from './lib/firebase';

const babyBackground = new URL('../assets/baby-background.webp', import.meta.url).href;
const SHOW_DIAPER_SUPPORT = false;

export default function App() {
  const [votes, setVotes] = useState<Vote[]>([]);
  const [hasVotedMessage, setHasVotedMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [databaseError, setDatabaseError] = useState<string | null>(null);

  useEffect(() => {
    const votesRef = ref(database, 'votes');

    return onValue(
      votesRef,
      (snapshot) => {
        const data = snapshot.val() as Record<string, Vote> | null;
        const syncedVotes = data
          ? Object.values(data).sort((a, b) => b.dataHora - a.dataHora)
          : [];

        setVotes(syncedVotes);
        setDatabaseError(null);
        setIsLoading(false);
      },
      (error) => {
        console.error('Falha ao sincronizar os votos:', error);
        setDatabaseError('Não foi possível carregar os palpites. Tente novamente.');
        setIsLoading(false);
      },
    );
  }, []);

  const handleVote = async (nome: string, sexo: VoteOption): Promise<boolean> => {
    const newVote: Vote = {
      id: crypto.randomUUID(),
      nome,
      sexo,
      dataHora: Date.now(),
    };

    // encodeURIComponent gera uma chave estável e evita caracteres proibidos pelo Firebase.
    const voteKey = encodeURIComponent(nome.toLocaleLowerCase('pt-BR')).replaceAll('.', '%2E');

    try {
      setDatabaseError(null);
      const result = await runTransaction(ref(database, `votes/${voteKey}`), (currentVote) => {
        if (currentVote === null) {
          return newVote;
        }

        return;
      });

      if (!result.committed) {
        setHasVotedMessage('Você já enviou seu palpite ❤️');
        setTimeout(() => setHasVotedMessage(null), 4000);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Falha ao salvar o voto:', error);
      setDatabaseError('Não foi possível salvar seu palpite. Tente novamente.');
      return false;
    }
  };

  return (
    <div className="min-h-screen font-sans relative text-gray-800">
      {/* Delicate baby-themed background */}
      <div
        className="fixed inset-0 pointer-events-none -z-20"
        style={{
          backgroundColor: '#fffcfa',
          backgroundImage: `url(${babyBackground})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '680px 680px',
          backgroundPosition: 'center top',
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none -z-10 bg-gradient-to-b from-white/20 via-white/55 to-white/30"
        aria-hidden="true"
      />
      
      <div className="container mx-auto py-12 md:py-16">
        <Header />
        <VoteForm
          onVote={handleVote}
          hasVotedMessage={hasVotedMessage}
          disabled={isLoading}
        />
        {isLoading && (
          <p className="text-center text-gray-500 font-medium mb-8">
            Carregando palpites...
          </p>
        )}
        {databaseError && (
          <p className="max-w-md mx-auto text-center text-red-500 bg-red-50 border border-red-100 rounded-xl p-3 mb-8">
            {databaseError}
          </p>
        )}
        {votes.length > 0 && <Stats votes={votes} />}
        <VoteList votes={votes} />
        {SHOW_DIAPER_SUPPORT && <DiaperSupport />}
        <Footer />
      </div>
    </div>
  );
}
