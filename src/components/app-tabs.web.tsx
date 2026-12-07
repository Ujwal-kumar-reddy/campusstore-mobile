import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  type TabTriggerSlotProps,
  type TabListProps,
} from 'expo-router/ui';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const HOME_SYMBOL = { ios: 'house', android: 'home', web: 'home' } as const;
const SELECTED_HOME_SYMBOL = { ios: 'house.fill', android: 'home', web: 'home' } as const;
const EXPLORE_SYMBOL = { ios: 'safari', android: 'explore', web: 'explore' } as const;

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="./" asChild>
            <TabButton icon="home">Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton icon="explore">Explore</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

type CampusTabButtonProps = TabTriggerSlotProps & { icon: 'home' | 'explore' };

export function TabButton({ children, icon, isFocused, ...props }: CampusTabButtonProps) {
  const { ref: _ref, ...pressableProps } = props;
  const color = isFocused ? '#183D32' : '#858A82';
  const symbolName =
    icon === 'home' ? (isFocused ? SELECTED_HOME_SYMBOL : HOME_SYMBOL) : EXPLORE_SYMBOL;

  return (
    <Pressable
      {...pressableProps}
      style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}>
      <SymbolView name={symbolName} tintColor={color} size={21} />
      <Text style={[styles.tabLabel, { color }]}>{children}</Text>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  return (
    <View {...props} className="campus-store-tab-safe-area" style={styles.tabListContainer}>
      {props.children}
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
    paddingTop: 5,
    backgroundColor: '#F5F1E7',
    borderTopWidth: 1,
    borderTopColor: '#DED8CA',
  },
  pressed: {
    opacity: 0.72,
  },
  tabButton: {
    flex: 1,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 6,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 14,
  },
});
