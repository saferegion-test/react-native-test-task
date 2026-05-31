import React from 'react';
import { TobBar } from '../../components/TobBar/TobBar';
import { ScrollView, Alert, View, Text, StyleSheet } from 'react-native';

const onBack = () => setTimeout(() => Alert.alert('Левая секция', 'Кнопка назад'), 0);
const btn1 = () => setTimeout(() => Alert.alert('Правая секция', 'Кнопка 1'), 0);
const btn2 = () => setTimeout(() => Alert.alert('Правая секция', 'Кнопка 2'), 0);
const btn3 = () => setTimeout(() => Alert.alert('Правая секция', 'Кнопка 3'), 0);

export const TestScreen = () => {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>

      <TobBar title="Title" />

      <Label text="2. title + title кнопки назад" />
      <TobBar title="Title" backTitle="Parent Title" onBack={onBack} />

      <Label text="3. title и 1 кнопка справа" />
      <TobBar title="Title" rightButtons={[{ iconName: 'plus', onPress: btn1 }]} />

      <Label text="4. title + тайтл кнопки назад + 1 кнопка справа" />
      <TobBar title="Title" backTitle="Parent Title" onBack={onBack} rightButtons={[{ iconName: 'plus', onPress: btn1 }]} />

      <Label text="5. title + тайтл кнопки назад + 3 кнопки справа" />
      <TobBar
        title="Title"
        backTitle="Parent Title"
        onBack={onBack}
        rightButtons={[
          { iconName: 'plus', onPress: btn1 },
          { iconName: 'plus', onPress: btn2 },
          { iconName: 'plus', onPress: btn3 },
        ]}
      />

      <View style={styles.spacer} />
    </ScrollView>
  );
};

const Label = ({ text }: { text: string }) => (
  <Text style={styles.label}>{text}</Text>
);

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#f2f2f7',
  },
  content: {
    paddingBottom: 40,
  },
  label: {
    fontSize: 12,
    marginTop: 24,
    marginBottom: 4,
    marginHorizontal: 16,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  spacer: {
    height: 40,
  },
});