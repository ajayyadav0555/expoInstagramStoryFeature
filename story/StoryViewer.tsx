import { Animated, Dimensions, Image, PanResponder, Pressable, View } from "react-native";
import {Video} from "expo-av"
import { useEffect, useRef, useState } from "react";
import ProgressBar from "./ProgressBar";



const { width, height } = Dimensions.get("window")
const StoryViewer = ({ data, initialIndex, onClose }: any) => {
    // ✅ hooks ALWAYS first
    const progress = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(0)).current;

    const [userIndex, setUserIndex] = useState(initialIndex);
    const [storyIndex, setStoryIndex] = useState(0);

    useEffect(() => {
        setUserIndex(initialIndex);
        setStoryIndex(0);
    }, [initialIndex]);
    console.log(data, " <------------")

    const currentUser = data?.[userIndex];
    const currentStory = currentUser?.stories?.[storyIndex];
    console.log(currentUser, " current user")

    const startProgress = (duration: number) => {
        progress.setValue(0);
        Animated.timing(progress, {
            toValue: 100,
            duration,
            useNativeDriver: false,
        }).start(({ finished }) => {
            if (finished) next();
        });
    };

    useEffect(() => {
        if (!currentStory) return;

        if (currentStory.type === "image") {
            startProgress(currentStory.duration || 5000);
        }

        return () => progress.stopAnimation();
    }, [storyIndex, userIndex, currentStory]);

    const next = () => {
        if (!currentUser) return;

        if (storyIndex < currentUser.stories.length - 1) {
            setStoryIndex(storyIndex + 1);
        } else {
            onClose();
        }
    };

    const prev = () => {
        if (storyIndex > 0) setStoryIndex(storyIndex - 1);
    };

    const panResponder = PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => g.dy > 20,
        onPanResponderMove: (_, g) => translateY.setValue(g.dy),
        onPanResponderRelease: (_, g) => {
            if (g.dy > 120) onClose();
            else {
                Animated.timing(translateY, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: false,
                }).start();
            }
        },
    });

    // ✅ CONDITIONAL JSX — NO EARLY RETURN
    return (
        <Animated.View
            {...panResponder.panHandlers}
            style={{ flex: 1, backgroundColor: "#000", transform: [{ translateY }] }}
        >
            {!currentStory ? (
                <View style={{ flex: 1, backgroundColor: "#000" }} />
            ) : (
                <>
                    <ProgressBar
                        stories={currentUser.stories}
                        current={storyIndex}
                        progress={progress}
                    />

                    {currentStory.type === "image" ? (
                        <Image
                            source={{ uri: currentStory.media }}
                            style={{ width, height, resizeMode: "cover" }}
                        />
                    ) : (

                        <Video
                            source={{ uri: currentStory.media }}
                            style={{ width, height }}
                            resizeMode="cover"
                            shouldPlay
                            onLoad={({ durationMillis }) => startProgress(durationMillis)}
                        />
                    )}

                    <Pressable style={{ position: "absolute", width: "50%", height: "100%" }} onPress={prev} />
                    <Pressable style={{ position: "absolute", width: "50%", height: "100%", right: 0 }} onPress={next} />
                </>
            )}
        </Animated.View>
    );
};





export default StoryViewer;