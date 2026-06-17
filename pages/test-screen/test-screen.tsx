import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { TobBar } from '../../components/TobBar';

export const TestScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TobBar
        title="Title"
        leftAction={{ text: 'Action', onPress: () => {} }}
        rightButtons={[{ text: 'Action', onPress: () => {} }]}
      />

      <TobBar
        title="Очень длинный заголовок"
        backTitle="Parent Title"
        onBackPress={() => {}}
        rightButtons={[
          { iconName: 'plus', onPress: () => {} },
          { iconName: 'plus', onPress: () => {} },
          { iconName: 'plus', onPress: () => {} },
        ]}
      />
      <TobBar
        title="Title"
        backTitle="Назад"
        onBackPress={() => {}}
        rightButtons={[
          { iconName: 'plus', onPress: () => {}, style: { color: 'red' } },
          { iconName: 'plus', onPress: () => {}, style: { color: 'blue' } },
        ]}
      />

      <TobBar
        title="Title"
        rightButtons={[{ iconName: 'plus', onPress: () => {} }]}
      />

      <TobBar />

      <TobBar leftAction={{ text: 'a', onPress: () => {} }} title="Title" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 24,
    marginBottom: 8,
    paddingHorizontal: 16,
  },
});
