import React, { useState } from "react";
import { ScrollView, View, Text, Image, ImageBackground } from "react-native";
import styles from "./styles";

const icons = {
  musicNotes: "https://cdn-icons-png.flaticon.com/512/4795/4795855.png",
  heart: "https://img.icons8.com/ios-glyphs/90/ffffff/like--v1.png",
  recentCover:
    "https://t3.ftcdn.net/jpg/15/38/46/36/360_F_1538463657_gdiJAA7lVQSiFx38AWrYxHswnzPbaQZq.jpg",
};

const filters = ["All", "Music", "Podcasts", "Audiobooks"];

const shortcuts = [
  {id:"s1", title:"Hot Hits Canada"},
  {id:"s2", title:"Pop Favourites"},
  {id:"s3", title:"Hip-Hop Central"},
  {id:"s4", title:"80s Hard Rock"},
  {id:"s5", title:"All About Country"},
  {id:"s6", title:"Upbeat mix"},
  {id:"s7", title:"Daily Wellness"},
  {id:"s8", title:"Release Radar"},
];

const recents = [
  {id:"r1", title:"Pop mix"},
  {id:"r2", title:"Hot Hits"},
  {id:"r3", title:"Upbeat Mix"},
  {id:"r4", title:"Daily Wellness"},
  {id:"r5", title:"Hip-Hop Central"},
  {id:"r6", title:"80s Hard Rock"},
];

const audiobooks = [
  {
    id: "a1",
    promo: "Included in Premium",
    title: "Mastering Conversations",
    author: "Helen Stone",
    cover:
      "https://assets.mediamodifier.com/mockups/5a4f3f42cf5ff576e8a70c76/audiobook-cover-mockup-generator.jpg",
  },
  {
    id: "a2",
    promo: "Included in Premium",
    title: "Control your mind and…",
    author: "Eric Robertson",
    cover:
      "https://assets.mediamodifier.com/mockups/5a4f3f42cf5ff576e8a70c76/audiobook-cover-mockup-generator.jpg",
  },
  {
    id: "a3",
    promo: "Included in Premium",
    title: "Ikigai: The japanese sec…",
    author: "Hector Garcia",
    cover:
      "https://assets.mediamodifier.com/mockups/5a4f3f42cf5ff576e8a70c76/audiobook-cover-mockup-generator.jpg",
  },
];

const PressableButtonOpacity = ({ children, style, onPress }) => {
  const [pressed, setPressed] = useState(false);
  return (
    <View
      style={[style, pressed && { opacity: 0.6 }]}
      onStartShouldSetResponder={() => true}
      onResponderGrant={() => setPressed(true)}
      onResponderRelease={(e) => {
        setPressed(false);
        if (onPress) onPress(e);
      }}
      onResponderTerminate={() => setPressed(false)}
    >
      {children}
    </View>
  );
};

const Pill = ({ label, active, onPress }) => (
  <PressableButtonOpacity
    onPress={onPress}
    style={[styles.pill, active && styles.pillActive]}
  >
    <Text style={[styles.pillText, active && styles.pillTextActive]}>
      {label}
    </Text>
  </PressableButtonOpacity>
);

const ShortcutCard = ({ title, onPress }) => (
  <PressableButtonOpacity style={styles.shortcutCard} onPress={onPress}>
    <View style={styles.shortcutLeft}>
      <Image source={{ uri: icons.musicNotes }} style={styles.shortcutIcon} />
    </View>
    <View style={styles.shortcutRight}>
      <Text numberOfLines={1} style={styles.shortcutText}>
        {title}
      </Text>
    </View>
  </PressableButtonOpacity>
);

const RecentCard = ({ title, meta1, meta2, onPress }) => (
  <PressableButtonOpacity style={styles.recentCard} onPress={onPress}>
    <ImageBackground
      source={{ uri: icons.recentCover }}
      resizeMode="cover"
      style={styles.recentCover}
      imageStyle={styles.recentCoverImage}
    >
      <View style={styles.recentCoverMask} />
      <View style={styles.recentTitleBadge}>
        <Text numberOfLines={1} style={styles.recentTitleBadgeText}>
          {title}
        </Text>
      </View>
    </ImageBackground>
    <View style={styles.recentMetaRow}>
      <Text style={styles.recentMeta}>{meta1}</Text>
      <Text style={styles.recentMeta}>User 1</Text>
    </View>
  </PressableButtonOpacity>
);

const AudiobookCard = ({ cover, promo, title, author, onPress }) => (
  <PressableButtonOpacity style={styles.bookCard} onPress={onPress}>
    <View style={styles.bookCoverWrap}>
      <Image source={{ uri: cover }} style={styles.bookCover} />
      <View style={styles.heartBadge}>
        <Image source={{ uri: icons.heart }} style={styles.heartIcon} />
      </View>
    </View>
    <View style={styles.bookPromo}>
      <Text numberOfLines={1} style={styles.bookPromoText}>
        {promo}
      </Text>
    </View>
    <View style={styles.bookTextWrap}>
      <Text numberOfLines={1} style={styles.bookTitle}>
        {title}
      </Text>
      <Text numberOfLines={1} style={styles.bookAuthor}>
        {author}
      </Text>
    </View>
  </PressableButtonOpacity>
);

const App = () => {
  const onPress = () => {};
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsRow}
        >
          {filters.map((f, i) => (
            <Pill key={f} label={f} active={i === 0} onPress={onPress} />
          ))}
        </ScrollView>
      </View>

      <View style={styles.shortcutsGrid}>
        {shortcuts.map((shortcut) => (
          <ShortcutCard
            key={shortcut.id}
            title={shortcut.title}
            onPress={onPress}
          />
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recents</Text>
      </View>

      <View style={styles.recentsGrid}>
        {recents.map((recentItem) => (
          <RecentCard
            key={recentItem.id}
            title={recentItem.title}
            meta1={recentItem.meta1}
            meta2={recentItem.meta2}
            onPress={onPress}
          />
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Audiobooks for you</Text>
      </View>

      <View style={styles.booksGrid}>
        {audiobooks.map((audioBook) => (
          <AudiobookCard
            key={audioBook.id}
            cover={audioBook.cover}
            promo={audioBook.promo}
            title={audioBook.title}
            author={audioBook.author}
            onPress={onPress}
          />
        ))}
      </View>

      <View style={styles.footerSpace} />
    </ScrollView>
  );
};

export default App;
