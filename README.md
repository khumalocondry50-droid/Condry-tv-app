
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';

const BLUE = '#2684FF';
const BG = '#080D18';
const PANEL = '#121C2D';
const WHITE = '#FFFFFF';
const MUTED = '#9AAAC0';

const sections = [
  'Home', 'Movies', 'Live TV', 'Sports',
  'Games', 'Music', 'My List', 'Remote',
  'Premium', 'Settings',
];

const catalogue = [
  { id: '1', title: 'Action Zone', category: 'Movies', emoji: '🎬', description: 'Discover action entertainment and adventure.' },
  { id: '2', title: 'Family Time', category: 'Movies', emoji: '🍿', description: 'Entertainment for the whole family.' },
  { id: '3', title: 'World Channels', category: 'Live TV', emoji: '📺', description: 'Explore available television channels.' },
  { id: '4', title: 'Sports Arena', category: 'Sports', emoji: '⚽', description: 'Discover sports programmes and highlights.' },
  { id: '5', title: 'Game Central', category: 'Games', emoji: '🎮', description: 'Your gaming entertainment hub.' },
  { id: '6', title: 'Music Lounge', category: 'Music', emoji: '🎵', description: 'Explore music and playlists.' },
  { id: '7', title: 'Kids Corner', category: 'Movies', emoji: '🧸', description: 'A family-friendly entertainment collection.' },
  { id: '8', title: 'Documentaries', category: 'Movies', emoji: '🌍', description: 'Explore educational programmes.' },
];

const Button = ({ title, onPress, primary = false }) => (
  <TouchableOpacity
    onPress={onPress}
    focusable
    activeOpacity={0.75}
    style={{
      backgroundColor: primary ? BLUE : PANEL,
      paddingVertical: 12,
      paddingHorizontal: 17,
      borderRadius: 10,
      marginRight: 8,
      marginBottom: 8,
    }}
  >
    <Text style={{ color: WHITE, fontWeight: '700' }}>{title}</Text>
  </TouchableOpacity>
);

const ContentCard = ({ item, onPress }) => (
  <TouchableOpacity
    focusable
    activeOpacity={0.8}
    onPress={onPress}
    style={{
      width: 155,
      minHeight: 150,
      backgroundColor: PANEL,
      borderRadius: 14,
      marginRight: 12,
      padding: 14,
      justifyContent: 'space-between',
    }}
  >
    <Text style={{ fontSize: 38 }}>{item.emoji}</Text>
    <View>
      <Text style={{ color: WHITE, fontSize: 15, fontWeight: 'bold' }}>
        {item.title}
      </Text>
      <Text style={{ color: MUTED, fontSize: 12, marginTop: 4 }}>
        {item.category}
      </Text>
    </View>
  </TouchableOpacity>
);

export default function App() {
  const [screen, setScreen] = useState('Home');
  const [selected, setSelected] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [search, setSearch] = useState('');
  const [volume, setVolume] = useState(5);
  const [connected, setConnected] = useState(false);

  const filtered = catalogue.filter(item =>
    (screen === 'Home' || screen === 'My List'
      ? true
      : item.category === screen) &&
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (screen !== 'My List' || watchlist.includes(item.id))
  );

  const openItem = item => {
    setSelected(item);
  };

  const toggleSaved = item => {
    setWatchlist(old =>
      old.includes(item.id)
        ? old.filter(id => id !== item.id)
        : [...old, item.id]
    );
  };

  const heading = (title, subtitle) => (
    <View style={{ marginTop: 24, marginBottom: 12 }}>
      <Text style={{ color: WHITE, fontSize: 21, fontWeight: 'bold' }}>
        {title}
      </Text>
      {subtitle ? (
        <Text style={{ color: MUTED, marginTop: 5 }}>{subtitle}</Text>
      ) : null}
    </View>
  );

  const renderCard = item => (
    <ContentCard
      key={item.id}
      item={item}
      onPress={() => openItem(item)}
    />
  );

  const renderCards = items => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {items.map(renderCard)}
    </ScrollView>
  );

  const detailScreen = () => (
    <View style={{ flex: 1 }}>
      <Button title="← Back" onPress={() => setSelected(null)} />
      <Text style={{ fontSize: 65, marginTop: 35 }}>
        {selected.emoji}
      </Text>
      <Text style={{ color: WHITE, fontSize: 28, fontWeight: 'bold', marginTop: 15 }}>
        {selected.title}
      </Text>
      <Text style={{ color: MUTED, marginTop: 10 }}>
        {selected.description}
      </Text>
      <Text style={{ color: BLUE, marginTop: 20 }}>
        {selected.category}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 25 }}>
        <Button
          title="▶ Explore"
          primary
          onPress={() => Alert.alert(
            'Content not connected',
            'Connect a licensed video or streaming source to enable playback.'
          )}
        />
        <Button
          title={watchlist.includes(selected.id) ? '♥ Saved' : '+ My List'}
          onPress={() => toggleSaved(selected)}
        />
      </View>
    </View>
  );

  const homeScreen = () => (
    <>
      <View style={{
        backgroundColor: '#142B4A',
        padding: 20,
        borderRadius: 18,
        marginTop: 18,
      }}>
        <Text style={{ color: '#75B5FF', fontWeight: 'bold' }}>
          WELCOME TO
        </Text>
        <Text style={{ color: WHITE, fontSize: 31, fontWeight: 'bold', marginTop: 8 }}>
          CONDRY TV
        </Text>
        <Text style={{ color: '#C4D7F0', marginTop: 8 }}>
          Your entertainment. Your world.
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 18 }}>
          <Button title="Explore movies" primary onPress={() => setScreen('Movies')} />
          <Button title="Gaming" onPress={() => setScreen('Games')} />
        </View>
      </View>

      {heading('Trending entertainment', 'Discover something new')}
      {renderCards(catalogue.slice(0, 4))}

      {heading('Sports & action', 'Stay connected to the action')}
      {renderCards(catalogue.filter(x => x.category === 'Sports'))}

      {heading('Gaming centre', 'Play and discover')}
      {renderCards(catalogue.filter(x => x.category === 'Games'))}

      {heading('Music lounge', 'Your music destination')}
      {renderCards(catalogue.filter(x => x.category === 'Music'))}
    </>
  );

  const remoteScreen = () => (
    <View style={{ alignItems: 'center', paddingTop: 20 }}>
      {heading('Condry TV Remote', 'Phone remote interface')}
      <Text style={{ color: connected ? '#4ADE80' : MUTED, marginBottom: 20 }}>
        {connected ? 'Demo connection enabled' : 'No TV connected'}
      </Text>
      <Button
        title={connected ? 'Disconnect demo' : 'Enable demo connection'}
        primary
        onPress={() => setConnected(!connected)}
      />
      <View style={{
        backgroundColor: PANEL,
        width: 245,
        padding: 22,
        borderRadius: 25,
        alignItems: 'center',
        marginTop: 25,
      }}>
        <Button title="▲" onPress={() => Alert.alert('Remote', 'Up command')} />
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Button title="◀" onPress={() => Alert.alert('Remote', 'Left command')} />
          <Button title="OK" primary onPress={() => Alert.alert('Remote', 'Select command')} />
          <Button title="▶" onPress={() => Alert.alert('Remote', 'Right command')} />
        </View>
        <Button title="▼" onPress={() => Alert.alert('Remote', 'Down command')} />
        <View style={{ flexDirection: 'row', marginTop: 15 }}>
          <Button title="⌂ Home" onPress={() => setScreen('Home')} />
          <Button title="↩ Back" onPress={() => setScreen('Home')} />
        </View>
        <Text style={{ color: WHITE, marginTop: 20 }}>Volume: {volume}</Text>
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <Button title="−" onPress={() => setVolume(Math.max(0, volume - 1))} />
          <Button title="+" onPress={() => setVolume(Math.min(10, volume + 1))} />
        </View>
      </View>
      <Text style={{ color: MUTED, textAlign: 'center', marginTop: 18 }}>
        Remote buttons are currently demonstrations.
        Real TV control requires device discovery and communication.
      </Text>
    </View>
  );

  const premiumScreen = () => (
    <View style={{ paddingTop: 20 }}>
      <Text style={{ color: BLUE, fontSize: 14, fontWeight: 'bold' }}>
        CONDRY TV MEMBERSHIP
      </Text>
      <Text style={{ color: WHITE, fontSize: 30, fontWeight: 'bold', marginTop: 12 }}>
        Upgrade your experience.
      </Text>
      <View style={{ backgroundColor: PANEL, padding: 22, borderRadius: 18, marginTop: 25 }}>
        <Text style={{ color: WHITE, fontSize: 23, fontWeight: 'bold' }}>
          Free
        </Text>
        <Text style={{ color: '#4ADE80', fontSize: 28, fontWeight: 'bold', marginVertical: 10 }}>
          R0
        </Text>
        <Text style={{ color: MUTED }}>Basic features and available free content.</Text>
      </View>
      <View style={{ backgroundColor: '#142B4A', padding: 22, borderRadius: 18, marginTop: 15 }}>
        <Text style={{ color: WHITE, fontSize: 23, fontWeight: 'bold' }}>
          Premium
        </Text>
        <Text style={{ color: '#75B5FF', fontSize: 30, fontWeight: 'bold', marginVertical: 10 }}>
          R49.99 / month
        </Text>
        {['Enhanced app experience', 'Premium features', 'Personal watchlists', 'Ad-free Condry-owned content'].map(x => (
          <Text key={x} style={{ color: WHITE, marginVertical: 6 }}>✓ {x}</Text>
        ))}
        <Button
          title="Join Premium"
          primary
          onPress={() => Alert.alert(
            'Premium membership',
            'Payment integration will be connected before real subscriptions are activated.'
          )}
        />
      </View>
    </View>
  );

  const gameScreen = () => (
    <>
      {heading('Game centre', 'Your entertainment playground')}
      <View style={{ backgroundColor: PANEL, padding: 20, borderRadius: 16 }}>
        <Text style={{ fontSize: 48 }}>🎮</Text>
        <Text style={{ color: WHITE, fontSize: 22, fontWeight: 'bold' }}>
          Condry Game Hub
        </Text>
        <Text style={{ color: MUTED, marginVertical: 10 }}>
          Discover Android games and compatible gaming services.
        </Text>
        <Button
          title="Explore games"
          primary
          onPress={() => Alert.alert(
            'Game hub',
            'The game catalogue and game launching integration will be added next.'
          )}
        />
      </View>
      {heading('Available categories')}
      {['Racing 🏎️', 'Adventure 🗺️', 'Sports ⚽', 'Puzzle 🧩'].map(x => (
        <View key={x} style={{ backgroundColor: PANEL, padding: 16, borderRadius: 10, marginBottom: 10 }}>
          <Text style={{ color: WHITE, fontWeight: 'bold' }}>{x}</Text>
        </View>
      ))}
    </>
  );

  const settingsScreen = () => (
    <>
      {heading('Settings', 'Manage your Condry TV experience')}
      {['Account and profile', 'Language', 'Playback preferences', 'Privacy and security', 'Help and support', 'About Condry TV'].map(x => (
        <TouchableOpacity
          key={x}
          onPress={() => Alert.alert(x, 'This settings feature will be connected in the next development stage.')}
          style={{ backgroundColor: PANEL, padding: 17, borderRadius: 12, marginBottom: 10 }}
        >
          <Text style={{ color: WHITE, fontWeight: '600' }}>{x}  ›</Text>
        </TouchableOpacity>
      ))}
    </>
  );

  const mainContent = () => {
    if (selected) return detailScreen();
    if (screen === 'Home') return homeScreen();
    if (screen === 'Remote') return remoteScreen();
    if (screen === 'Premium') return premiumScreen();
    if (screen === 'Games') return gameScreen();
    if (screen === 'Settings') return settingsScreen();

    return (
      <>
        {heading(screen, `Explore ${screen.toLowerCase()}`)}
        {screen === 'Music' && (
          <View style={{ backgroundColor: PANEL, padding: 18, borderRadius: 12, marginBottom: 15 }}>
            <Text style={{ color: WHITE }}>🎧 Music and playlists</Text>
            <Text style={{ color: MUTED, marginTop: 5 }}>Connect supported music providers for playback.</Text>
          </View>
        )}
        <Text style={{ color: MUTED, marginBottom: 12 }}>
          {screen === 'My List'
            ? `${watchlist.length} saved items`
            : 'Explore the available catalogue'}
        </Text>
        {filtered.length === 0 ? (
          <Text style={{ color: MUTED, marginTop: 25 }}>
            No content found. Try another search.
          </Text>
        ) : (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {filtered.map(item => (
              <View key={item.id} style={{ marginBottom: 12 }}>
                {renderCard(item)}
              </View>
            ))}
          </View>
        )}
      </>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BG }}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
      }}>
        <View>
          <Text style={{ color: BLUE, fontSize: 23, fontWeight: 'bold' }}>
            CONDRY TV
          </Text>
          <Text style={{ color: MUTED, fontSize: 10 }}>
            ENTERTAINMENT HUB
          </Text>
        </View>
        <TouchableOpacity onPress={() => setScreen('Premium')} focusable>
          <Text style={{ color: '#FFD166', fontWeight: 'bold' }}>
            ★ PREMIUM
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ paddingHorizontal: 15 }}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search entertainment..."
          placeholderTextColor={MUTED}
          style={{
            backgroundColor: PANEL,
            color: WHITE,
            borderRadius: 10,
            padding: 13,
            marginBottom: 8,
          }}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {sections.map(item => (
            <Button
              key={item}
              title={item}
              primary={screen === item}
              onPress={() => {
                setSelected(null);
                setSearch('');
                setScreen(item);
              }}
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 45 }}
      >
        {mainContent()}
        <View style={{ marginTop: 35, borderTopWidth: 1, borderColor: '#263349', paddingTop: 15 }}>
          <Text style={{ color: MUTED, textAlign: 'center', fontSize: 11 }}>
            © 2026 CONDRY TV. ALL RIGHTS RESERVED.
          </Text>
          <Text style={{ color: MUTED, textAlign: 'center', fontSize: 10, marginTop: 5 }}>
            One screen. Endless entertainment.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

