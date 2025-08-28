import React from 'react';
import { View } from 'react-native';
import LottieView from 'lottie-react-native';

export default function Loader() {
    return (
        <View style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
        }}>
            <LottieView
                source={require('../public/loaders/MHu6hPXxNT.json')}
                autoPlay
                loop
                speed={0.5}
                style={{
                    width: 100,
                    height: 100,
                }}
            />
        </View>
    );
}
