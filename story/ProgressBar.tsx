import { View, Text, Animated } from 'react-native'
import React from 'react'

const ProgressBar = ({ stories, current, progress }: any) => {
    return (
        <View>
            {stories?.map((story: any, i: number) => {
                return (
                    <View key={i}
                        style={{
                            position: "absolute",
                            top: 50,
                            left: 10,
                            right: 10,
                            flexDirection: "row",
                            zIndex: 10,
                            backgroundColor: "rgba(214, 39, 39, 0.3)",
                            height:3
                        }}
                    >
                        <Animated.View
                            style={{
                                backgroundColor: "white",
                                height: 3,
                                width:
                                    i < current
                                        ? "100%"
                                        : i === current
                                            ? progress.interpolate({
                                                inputRange: [0, 100],
                                                outputRange: ["0%", "100%"],
                                            })
                                            : "0%",
                            }}
                        />
                    </View>
                )
            })}
        </View>
    )
}

export default ProgressBar