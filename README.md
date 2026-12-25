
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  SafeAreaView
} from 'react-native';

const GOLD = '#D6AD55';
const BG = '#10131B';
const PANEL = '#202635';
const WHITE = '#FFFFFF';

export default function App() {
  const [page, setPage] = useState('Home');
  const [game, setGame] = useState(null);
  const [board, setBoard] = useState(Array(9).fill(''));
  const [turn, setTurn] = useState('X');
  const [connected, setConnected] = useState(false);

  const button = (label, action, color = PANEL) => (
    <Pressable
      onPress={action}
      style={{
        backgroundColor: color,
        padding: 17,
        borderRadius: 12,
        marginVertical: 5,
        alignItems: 'center'
      }}
    >
      <Text style={{ color: WHITE, fontWeight: 'bold' }}>
        {label}
      </Text>
    </Pressable>
  );

  const heading = (title, subtitle) => (
    <View style={{ marginBottom: 18 }}>
      <Text style={{
        color: GOLD,
        fontSize: 27,
        fontWeight: 'bold'
      }}>
        {title}
      </Text>
      <Text style={{ color: '#ADB4C3', marginTop: 5 }}>
        {subtitle}
      </Text>
    </View>
  );

  const tile = (icon, title, description, action) => (
    <Pressable
      onPress={action}
      style={{
        backgroundColor: PANEL,
        padding: 20,
        borderRadius: 15,
        marginBottom: 12
      }}
    >
      <Text style={{ fontSize: 30 }}>{icon}</Text>
      <Text style={{
        color: GOLD,
        fontSize: 19,
        fontWeight: 'bold',
        marginTop: 8
      }}>
        {title}
      </Text>
      <Text style={{ color: '#C1C6D0', marginTop: 5 }}>
        {description}
      </Text>
    </Pressable>
  );

  function playMove(index) {
    if (board[index] || winner(board)) return;

    const next = [...board];
    next[index] = turn;
    setBoard(next);

    if (!winner(next)) {
      setTurn(turn === 'X' ? 'O' : 'X');
    }
  }

  function winner(squares) {
    const lines = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    for (const [a,b,c] of lines) {
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) return squares[a];
    }
    return null;
  }

  const result = winner(board);

  function openGame(name) {
    setGame(name);
    setBoard(Array(9).fill(''));
    setTurn('X');
  }

  function goBack() {
    setGame(null);
    setPage('Games');
  }

  function content() {
    if (game === 'Tic-Tac-Toe') {
      return (
        <View>
          {heading('TIC-TAC-TOE', 'Two players. One board.')}

          <Text style={{ color: WHITE, fontSize: 18, marginBottom: 15 }}>
            {result ? `Winner: ${result}` :
             board.every(Boolean) ? 'Draw!' : `Player ${turn}'s turn`}
          </Text>

          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap'
          }}>
            {board.map((value, index) => (
              <Pressable
                key={index}
                onPress={() => playMove(index)}
                style={{
                  width: '31%',
                  aspectRatio: 1,
                  margin: '1%',
                  backgroundColor: PANEL,
                  borderRadius: 12,
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Text style={{
                  color: GOLD,
                  fontSize: 38,
                  fontWeight: 'bold'
                }}>
                  {value}
                </Text>
              </Pressable>
            ))}
          </View>

          {button('PLAY AGAIN', () => openGame('Tic-Tac-Toe'), GOLD)}
          {button('BACK TO GAMES', goBack)}
        </View>
      );
    }

    if (page === 'Home') {
      return (
        <>
          {heading('COND​​RY TV', 'YOUR ENTERTAINMENT HUB')}

          <View style={{
            backgroundColor: '#343044',
            padding: 22,
            borderRadius: 16,
            marginBottom: 18
          }}>
            <Text style={{ color: GOLD, fontSize: 23, fontWeight: 'bold' }}>
              Welcome to Condry TV
            </Text>
            <Text style={{ color: WHITE, marginTop: 8 }}>
              Watch. Play. Listen. Enjoy.
            </Text>
          </View>

          {tile('🎬', 'WATCH', 'Movies and streaming', () => setPage('Watch'))}
          {tile('🎮', 'PLAY', 'Games and arcade', () => setPage('Games'))}
          {tile('🎵', 'SOUND', 'Music and audio', () => setPage('Sound'))}
          {tile('📱', 'CONNECT', 'Phone remote and TV connection', () => setPage('Connect'))}
        </>
      );
    }

    if (page === 'Watch') {
      return (
        <>
          {heading('COND​​RY WATCH', 'Movies and streaming')}
          {tile('▶️', 'My Media', 'Your own video collection', () => {})}
          {tile('📡', 'Streaming Services', 'Open supported streaming services', () => {})}
          {tile('📺', 'Live TV', 'Your authorised live TV sources', () => {})}
        </>
      );
    }

    if (page === 'Games') {
      return (
        <>
          {heading('COND​​RY PLAY', 'Choose your game')}
          {tile('💧', 'Water Ring Toss', 'Pump water and catch the rings', () => openGame('Water Ring Toss'))}
          {tile('⭕', 'Tic-Tac-Toe', 'Play with another person', () => openGame('Tic-Tac-Toe'))}
          {tile('🐍', 'Snake', 'Classic arcade challenge', () => openGame('Snake'))}
          {tile('🧱', 'Brick Breaker', 'Break the blocks', () => openGame('Brick Breaker'))}

          {game && (
            <Text style={{ color: GOLD }}>
              {game} is selected. Its full game engine is the next development task.
            </Text>
          )}
        </>
      );
    }

    if (page === 'Sound') {
      return (
        <>
          {heading('COND​​RY SOUND', 'Your music centre')}
          {tile('🎧', 'Music Library', 'Listen to your own music', () => {})}
          {tile('🔊', 'Audio Player', 'Your audio playback area', () => {})}
        </>
      );
    }

    if (page === 'Connect') {
      return (
        <>
          {heading('PHONE TO TV', 'Your phone is the controller')}

          <Text style={{ color: WHITE, marginBottom: 12 }}>
            TV status: {connected ? 'Connected (demo)' : 'Not connected'}
          </Text>

          {button('SEARCH FOR TV', () => setConnected(false))}
          {button('DEMO CONNECT', () => setConnected(true), GOLD)}

          <Text style={{ color: WHITE, marginVertical: 15 }}>
            Navigation controls
          </Text>

          {button('▲', () => {})}
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            {button('◀', () => {})}
            {button('OK', () => {}, GOLD)}
            {button('▶', () => {})}
          </View>
          {button('▼', () => {})}

          <Text style={{ color: '#ADB4C3', marginTop: 12 }}>
            These are interface demonstrations. Real TV discovery and
            remote commands will be connected through the next native
            development stage.
          </Text>
        </>
      );
    }

    return null;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BG }}>
      <View style={{
        padding: 18,
        borderBottomWidth: 1,
        borderColor: '#343B4A'
      }}>
        <Text style={{
          color: GOLD,
          fontSize: 25,
          fontWeight: 'bold'
        }}>
          CONDRY TV
        </Text>
        <Text style={{ color: '#ADB4C3' }}>
          Entertainment without limits
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 35 }}>
        {game === 'Tic-Tac-Toe' ? content() : content()}
        {game && game !== 'Tic-Tac-Toe' &&
          button('BACK TO GAMES', goBack)}
      </ScrollView>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 12,
        backgroundColor: '#1B202B'
      }}>
        {['Home', 'Watch', 'Games', 'Sound', 'Connect'].map(item => (
          <Pressable key={item} onPress={() => {
            setGame(null);
            setPage(item);
          }}>
            <Text style={{
              color: page === item ? GOLD : WHITE,
              fontSize: 11,
              fontWeight: 'bold'
            }}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

