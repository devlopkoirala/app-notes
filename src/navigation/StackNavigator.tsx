import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TabNavigator } from './TabNavigator';
import { CreateNoteScreen } from '../screens/CreateNoteScreen';
import { EditNoteScreen } from '../screens/EditNoteScreen';
import { NoteDetailScreen } from '../screens/NoteDetailScreen';

export type RootStackParamList = {
  Tabs: undefined;
  CreateNote: undefined;
  EditNote: { noteId: string };
  NoteDetail: { noteId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const StackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen
        name="CreateNote"
        component={CreateNoteScreen}
        options={{
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen name="EditNote" component={EditNoteScreen} />
      <Stack.Screen name="NoteDetail" component={NoteDetailScreen} />
    </Stack.Navigator>
  );
};
