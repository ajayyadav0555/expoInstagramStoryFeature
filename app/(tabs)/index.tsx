import {  StyleSheet} from 'react-native';
import { Modal } from "react-native";


import { SafeAreaView } from 'react-native-safe-area-context';
import StoriesRow from '@/story/StoriesRow';
import {STORIES} from "@/story/data"
import { useState } from 'react';
import StoryViewer from '@/story/StoryViewer';
export default function HomeScreen() {

  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  return (
    <SafeAreaView>
      <StoriesRow 
      data={STORIES}
      onPress={(i)=>{
        console.log("first")
        setIndex(i)
        setOpened(true)
      }}
      />

      <Modal visible={opened} transparent>
        <StoryViewer
          data={STORIES}
          initialIndex={index}
          onClose={() => setOpened(false)}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
