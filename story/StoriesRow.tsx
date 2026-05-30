import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native'
import React from 'react'




type StoriesRowProps = {
    data: any,
    onPress: (i: any) => void
}
const StoriesRow = ({ data, onPress }: StoriesRowProps) => {
    console.log(data)
    return (
        <FlatList
            data={data}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item, index }) => (
                <TouchableOpacity onPress={()=>onPress(index)}>
                    <Image
                        source={{ uri: item.avatar }}
                        style={{
                            width: 80,
                            height: 80,
                            borderRadius: 40,
                            marginRight: 10,
                            borderWidth: 3,
                            borderColor: index === 0 ? '#ff6c00' : 'transparent'
                        }}
                    />
                </TouchableOpacity>
            )}

        />
    )
}

export default StoriesRow