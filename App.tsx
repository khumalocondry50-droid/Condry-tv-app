import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const COLORS = {
  background: '#080D18',
  panel: '#121C2D',
  blue: '#2684FF',
  white: '#FFFFFF',
  muted: '#9AAAC0',
  green: '#4ADE80',
  gold: '#FFD166',
};

type Section =
  | 'Home'
  | 'Movies'
  | 'Live TV'
  | 'Sports'
  | 'Games'
  | 'Music'
  | 'My List'
  | 'Remote'
  | 'Premium'
  | 'Settings';

type CatalogueItem = {
  id: string;
  title: string;
  category: Exclude<Section, 'Home' | 'My List' | 'Remote' | 'Premium' | 'Settings'>;
  emoji: string;
  description: string;
};

const sections: Section[] = [
  'Home',
  'Movies',
  'Live TV',
  'Sports',
  'Games',
  'Music',
  'My List',
  'Remote',
  'Premium',
  'Settings',
];

const catalogue: CatalogueItem[] = [
  { id: '1', title: 'Action Zone', category: 'Movies', emoji: '🎬', description: 'Action entertainment and adventure.' },
  { id: '2', title: 'Family Time', category: 'Movies', emoji: '🍿', description: 'Entertainment for the whole family.' },
  { id: '3', title: 'World Channels', category: 'Live TV', emoji: '📺', description: 'Explore available television channels.' },
  { id: '4', title: 'Sports Arena', category: 'Sports', emoji: '⚽', description: 'Sports programmes and highlights.' },
  { id: '5', title: 'Game Central', category: 'Games', emoji: '🎮', description: 'Your gaming entertainment hub.' },
  { id: '6', title: 'Music Lounge', category: 'Music', emoji: '🎵', description: 'Music and playlists.' },
  { id: '7', title: 'Kids Corner', category: 'Movies', emoji: '🧸', description: 'A family-friendly entertainment collection.' },
  { id: '8', title: 'Documentaries', category: 'Movies', emoji: '🌍', description: 'Educational programmes.' },
];

export default function App() {
  const [section, setSection] = useState<Section>('Home');
  const [selected, setSelected] = useState<CatalogueItem | null>(null);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [volume, setVolume] = useState(5);
  const [connected, setConnected] = useState(false);

  const changeSection = (next: Section) => {
    setSelected(null);
    setSearch('');
    setSection(next);
  };

  const toggleSaved = (item: CatalogueItem) => {
    setWatchlist(current =>
      current.includes(item.id)
        ? current.filter(id => id !== item.id)
        : [...current, item.id],
    );
  };

  const filtered = catalogue.filter(item => {
    const matchesSection =
      section === 'Home' ||
      section === 'My List' ||
      section === 'Remote' ||
      section === 'Premium' ||
      section === 'Settings' ||
      item.category === section;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesList = section !== 'My List' || watchlist.includes(item.id);
    return matchesSection && matchesSearch && matchesList;
  });

  const renderCard = (item: CatalogueItem) => (
    <TouchableOpacity
      key={item.id}
      activeOpacity={0.75}
      onPress={() => setSelected(item)}
      style={styles.card}
    >
      <Text style={styles.cardEmoji}>{item.emoji}</Text>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardCategory}>{item.category}</Text>
    </TouchableOpacity>
  );

  const renderDetail = () => {
    if (!selected) return null;
    return (
      <View style={styles.detail}>
        <TouchableOpacity onPress={() => setSelected(null)} style={styles.button}>
          <Text style={styles.buttonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.detailEmoji}>{selected.emoji}</Text>
        <Text style={styles.detailTitle}>{selected.title}</Text>
        <Text style={styles.muted}>{selected.description}</Text>
        <Text style={styles.detailCategory}>{selected.category}</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() =>
              Alert.alert('Content not connected', 'Connect a licensed source before playback.')
            }
          >
            <Text style={styles.buttonText}>▶ Explore</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => toggleSaved(selected)}
          >
            <Text style={styles.buttonText}>
              {watchlist.includes(selected.id) ? '♥ Saved' : '+ My List'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderRemote = () => (
    <View style={styles.remote}>
      <Text style={styles.heading}>Condry TV Remote</Text>
      <Text style={[styles.muted, { color: connected ? COLORS.green : COLORS.muted }]}>
        {connected ? 'Demo connection enabled' : 'No TV connected'}
      </Text>
      <TouchableOpacity
        style={[styles.button, styles.primaryButton]}
        onPress={() => setConnected(current => !current)}
      >
        <Text style={styles.buttonText}>{connected ? 'Disconnect demo' : 'Enable demo connection'}</Text>
      </TouchableOpacity>
      <View style={styles.remotePad}>
        {['▲', 'OK', '▼'].map(label => (
          <TouchableOpacity
            key={label}
            style={[styles.button, label === 'OK' && styles.primaryButton]}
            onPress={() => Alert.alert('Remote', `${label} command`)}
          >
            <Text style={styles.buttonText}>{label}</Text>
          </TouchableOpacity>
        ))}
        <View style={styles.buttonRow}>
          {['◀', '▶'].map(label => (
            <TouchableOpacity
              key={label}
              style={styles.button}
              onPress={() => Alert.alert('Remote', `${label} command`)}
            >
              <Text style={styles.buttonText}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={[styles.muted, { marginVertical: 10 }]}>Volume: {volume}</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setVolume(current => Math.max(0, current - 1))}
          >
            <Text style={styles.buttonText}>−</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setVolume(current => Math.min(10, current + 1))}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderContent = () => {
    if (selected) return renderDetail();
    if (section === 'Remote') return renderRemote();
    if (section === 'Settings') {
      return (
        <View style={styles.content}>
          <Text style={styles.heading}>Settings</Text>
          {['Account and profile', 'Language', 'Playback', 'Privacy', 'Help'].map(label => (
            <TouchableOpacity
              key={label}
              style={styles.settingsRow}
              onPress={() =>
                Alert.alert(label, 'This settings feature will be connected in the next development stage.')
              }
            >
              <Text style={styles.cardTitle}>{label}  ›</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    }
    if (section === 'Premium') {
      return (
        <View style={styles.content}>
          <Text style={styles.heading}>Premium Membership</Text>
          <View style={styles.premiumCard}>
            <Text style={styles.cardTitle}>Premium</Text>
            <Text style={styles.price}>R49.99 / month</Text>
            <Text style={styles.muted}>Personal watch-lists and Condry-owned content.</Text>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={() =>
                Alert.alert('Premium membership', 'Payment integration is not configured yet.')
              }
            >
              <Text style={styles.buttonText}>Join Premium</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.content}>
        <Text style={styles.heading}>
          {section === 'Home' ? 'Condry TV' : section}
        </Text>
        {section === 'Home' && (
          <View style={styles.hero}>
            <Text style={styles.heroLabel}>WELCOME TO</Text>
            <Text style={styles.heroTitle}>CONDRY TV</Text>
            <Text style={styles.muted}>Your entertainment. Your world.</Text>
          </View>
        )}
        {filtered.length === 0 ? (
          <Text style={styles.muted}>No content found. Try another search.</Text>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardList}>
            {filtered.map(renderCard)}
          </ScrollView>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>CONDRY TV</Text>
          <Text style={styles.brandSub}>ENTERTAINMENT HUB</Text>
        </View>
        <TouchableOpacity onPress={() => changeSection('Premium')}>
          <Text style={styles.premiumLabel}>★ PREMIUM</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.searchArea}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search entertainment..."
          placeholderTextColor={COLORS.muted}
          style={styles.search}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {sections.map(item => (
            <TouchableOpacity
              key={item}
              onPress={() => changeSection(item)}
              style={[styles.tab, section === item && styles.activeTab]}
            >
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <ScrollView style={styles.main}>{renderContent()}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { color: COLORS.blue, fontSize: 23, fontWeight: '700' },
  brandSub: { color: COLORS.muted, fontSize: 10 },
  premiumLabel: { color: COLORS.gold, fontWeight: '700' },
  searchArea: { paddingHorizontal: 15 },
  search: {
    backgroundColor: COLORS.panel,
    color: COLORS.white,
    borderRadius: 10,
    padding: 13,
    marginBottom: 8,
  },
  tab: {
    backgroundColor: COLORS.panel,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginRight: 8,
  },
  activeTab: { backgroundColor: COLORS.blue },
  main: { flex: 1 },
  content: { padding: 16, minHeight: 500 },
  hero: {
    backgroundColor: '#142B4A',
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
  },
  heroLabel: { color: '#75B5FF', fontWeight: '700' },
  heroTitle: { color: COLORS.white, fontSize: 31, fontWeight: '700', marginVertical: 8 },
  heading: { color: COLORS.white, fontSize: 21, fontWeight: '700', marginBottom: 12 },
  muted: { color: COLORS.muted },
  cardList: { flexGrow: 0 },
  card: {
    width: 155,
    height: 150,
    backgroundColor: COLORS.panel,
    borderRadius: 14,
    marginRight: 12,
    padding: 14,
    justifyContent: 'space-between',
  },
  cardEmoji: { fontSize: 38 },
  cardTitle: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  cardCategory: { color: COLORS.muted, fontSize: 12 },
  detail: { padding: 16, minHeight: 500 },
  detailEmoji: { fontSize: 65, marginTop: 35 },
  detailTitle: { color: COLORS.white, fontSize: 28, fontWeight: '700', marginTop: 15 },
  detailCategory: { color: COLORS.blue, marginTop: 20 },
  buttonRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginTop: 10 },
  button: {
    backgroundColor: COLORS.panel,
    paddingVertical: 12,
    paddingHorizontal: 17,
    borderRadius: 10,
    marginRight: 8,
    marginBottom: 8,
  },
  primaryButton: { backgroundColor: COLORS.blue },
  buttonText: { color: COLORS.white, fontWeight: '700' },
  remote: { padding: 16, alignItems: 'center', minHeight: 500 },
  remotePad: {
    backgroundColor: COLORS.panel,
    width: 245,
    padding: 22,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 25,
  },
  settingsRow: {
    backgroundColor: COLORS.panel,
    padding: 17,
    borderRadius: 12,
    marginBottom: 10,
  },
  premiumCard: {
    backgroundColor: '#142B4A',
    padding: 22,
    borderRadius: 18,
  },
  price: { color: COLORS.blue, fontSize: 30, fontWeight: '700', marginVertical: 10 },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
