import { View, Text, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { useStore } from './Store';
import { useNavigation } from '@react-navigation/native'
import InAppBrowser from 'react-native-inappbrowser-reborn';

const LoginPage = () => {
    const navigation = useNavigation();
    const handleLogin = async () => {
        try {
            const authUrl = 'https://inventory-management-backend-woad.vercel.app/auth/google';
            const redirectUrl = 'inventoryapp://auth/callback';

            if (await InAppBrowser.isAvailable()) {
                const result = await InAppBrowser.openAuth(authUrl, redirectUrl, {
                    dismissButtonStyle: 'cancel',
                    showTitle: false,
                    enableUrlBarHiding: true,
                    enableDefaultShare: false,
                });
                if (result.type === 'success' && result.url) {
                    const token = result.url.split('token=')[1];
                    if (token) {
                        await AsyncStorage.setItem('userToken', token);
                        useStore.getState().setIsLoggedIn(true);
                        Alert.alert('Login Successful', 'You are now logged in.');
                        navigation.navigate('home');
                    }
                }
            } else {
                Alert.alert('In-app browser is not available');
            }
        } catch (error) {
            Alert.alert('Login failed', error.message);
            console.error('Login failed', error);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Inventory Login</Text>
                </View>
            </View>
            <View style={styles.formContainer}>
                <View style={styles.logoContainer}>
                    <Image source={require('../public/Inventory-logo.png')} style={styles.logo} />
                </View>
                <Text style={styles.welcomeText}>Welcome to Inventory Management</Text>
                <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                    <Text style={styles.loginButtonText}>Sign In With Google</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#4285f4',
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 10,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
    },
    formContainer: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        marginBottom: 30,
        alignItems: 'center',
        elevation: 10,
    },
    logo: {
        width: 80,
        height: 80,
        borderRadius: 20,
        backgroundColor: '#e0e0e0',
    },
    welcomeText: {
        fontSize: 18,
        color: '#333',
        fontWeight: '500',
        marginBottom: 30,
        textAlign: 'center',
    },
    loginButton: {
        backgroundColor: '#4285f4',
        borderRadius: 8,
        paddingVertical: 15,
        paddingHorizontal: 40,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    loginButtonText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 18,
    },
});

export default LoginPage;