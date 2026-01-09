import { Platform, StyleSheet, Text, View } from 'react-native';
import { Button } from 'tamagui';

import { HelloWave } from '@/components/hello-wave';
import { router } from 'expo-router';


export default function HomeScreen() {
    return (
        <View   >
            <View style={styles.titleContainer}>
                <Text >Welcome!</Text>
                <HelloWave />
            </View>
            <View style={styles.stepContainer}>
                <Text >Step 1: Try it</Text>
                <Text>
                    Edit <Text  >app/(tabs)/index.tsx</Text> to see changes.
                    Press{' '}
                    <Text >
                        {Platform.select({
                            ios: 'cmd + d',
                            android: 'cmd + m',
                            web: 'F12',
                        })}
                    </Text>{' '}
                    to open developer tools.
                </Text>
            </View>
            <Button
                width={'50%'}
                alignSelf='center'
                justifyContent='center'
                onPress={() => { router.push('/Counter') }} >Open Counter</Button>

        </View>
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
