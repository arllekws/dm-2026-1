import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const IMAGE_DEFAULT = "https://images.unsplash.com/photo-15443423243-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=300";

interface ThemeColors {
    bg: string;
    card: string;
    text: string;
    subtext: string;
    primary: string;
    accent: string;
    border: string;
    input: string;
    success: string;
    shadow: string;
}

interface AppTheme {
    light: ThemeColors;
    dark: ThemeColors;
}

const THEME: AppTheme = {
    light: {
        bg: '#F8FAFC',
        card: '#FFFFFF',
        text: '#0F172A',
        subtext: '#64748B',
        primary: '#2563EB',
        accent: '#3B82F6',
        border: '#E2E8F0',
        input: '#F1F5F9',
        success: '#10B981',
        shadow: 'rgba(0, 0, 0, 0.1)',
    },
    dark: {
        bg: '#0F172A',
        card: '#1E293B',
        text: '#F8FAFC',
        subtext: '#94A3B8',
        primary: '#3B82F6',
        accent: '#60A5FA',
        border: '#334155',
        input: '#111827',
        success: '#34D399',
        shadow: 'rgba(0, 0, 0, 0.3)',
    }
};

interface ProfileProps { }

const Profile: React.FC<ProfileProps> = () => {
    const [darkMode, setDarkMode] = useState<boolean>(false);
    const [name, setName] = useState<string>('');
    const [currentImage, setCurrentImage] = useState<string>(IMAGE_DEFAULT);

    const theme: ThemeColors = darkMode ? THEME.dark : THEME.light;

    const pickImage = async (): Promise<void> => {
        // Solicita permissão e abre a galeria
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setCurrentImage(result.assets[0].uri);
        }
    };

    const clearName = (): void => setName('');

    const handleSave = (): void => {
        if (name.trim() === '') {
            Alert.alert("Atenção", "Por favor, insira seu nome antes de salvar.");
        } else {
            Alert.alert("Perfil Atualizado! ✨", `O nome "${name}" foi salvo com sucesso.`);
        }
    };

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.bg }]}>
            <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <Pressable onPress={Keyboard.dismiss} style={{ flex: 1 }}>
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Header Section */}
                        <View style={styles.header}>
                            <View>
                                <Text style={[styles.greeting, { color: theme.subtext }]}>Bem-vindo ao</Text>
                                <Text style={[styles.title, { color: theme.text }]}>Perfil Rápido</Text>
                            </View>
                            <View style={styles.themeToggle}>
                                <Ionicons
                                    name={darkMode ? "moon" : "sunny"}
                                    size={20}
                                    color={darkMode ? "#FCD34D" : "#F59E0B"}
                                />
                                <Switch
                                    value={darkMode}
                                    onValueChange={setDarkMode}
                                    trackColor={{ false: "#CBD5E1", true: theme.accent }}
                                    thumbColor="#fff"
                                    ios_backgroundColor="#CBD5E1"
                                />
                            </View>
                        </View>

                        {/* Profile Card */}
                        <View style={[styles.card, {
                            backgroundColor: theme.card,
                            borderColor: theme.border,
                            shadowColor: theme.shadow
                        }]}>

                            {/* Avatar Section */}
                            <View style={styles.avatarContainer}>
                                <View style={[styles.imageWrapper, { borderColor: theme.accent }]}>
                                    <Image
                                        source={{ uri: currentImage }}
                                        style={styles.profileImage}
                                        resizeMode="cover"
                                    />
                                </View>
                                <TouchableOpacity
                                    style={[styles.refreshBtn, {
                                        backgroundColor: theme.card,
                                        borderColor: theme.border
                                    }]}
                                    onPress={pickImage}
                                    activeOpacity={0.7}
                                >
                                    <Ionicons name="camera" size={24} color={theme.primary} />
                                </TouchableOpacity>
                            </View>

                            {/* Input Section */}
                            <View style={styles.inputGroup}>
                                <View style={styles.labelContainer}>
                                    <Text style={[styles.label, { color: theme.text }]}>Nome Completo</Text>
                                    <Text style={[styles.charCount, { color: theme.subtext }]}>
                                        {name.length}/40
                                    </Text>
                                </View>

                                <View style={[styles.inputWrapper, {
                                    backgroundColor: theme.input,
                                    borderColor: name.length > 0 ? theme.accent : theme.border
                                }]}>
                                    <Ionicons name="person-outline" size={20} color={theme.subtext} style={styles.inputIcon} />
                                    <TextInput
                                        style={[styles.input, { color: theme.text }]}
                                        placeholder="Como você se chama?"
                                        placeholderTextColor={theme.subtext}
                                        value={name}
                                        onChangeText={(val) => val.length <= 40 && setName(val)}
                                        autoCorrect={false}
                                    />
                                    {name.length > 0 && (
                                        <TouchableOpacity onPress={clearName} style={styles.clearBtn}>
                                            <Ionicons name="close-circle" size={18} color={theme.subtext} />
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>

                            {/* Action Button */}
                            <TouchableOpacity
                                style={[
                                    styles.saveButton,
                                    { backgroundColor: theme.primary },
                                    !name.trim() && styles.saveButtonDisabled
                                ]}
                                onPress={handleSave}
                                activeOpacity={0.8}
                                disabled={!name.trim()}
                            >
                                <Text style={styles.saveButtonText}>Salvar Alterações</Text>
                                <Ionicons name="arrow-forward" size={20} color="#fff" style={{ marginLeft: 8 }} />
                            </TouchableOpacity>
                        </View>

                        <Text style={[styles.footerText, { color: theme.subtext }]}>
                            Seu perfil é visível apenas para você.
                        </Text>
                    </ScrollView>
                </Pressable>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 32,
    },
    greeting: {
        fontSize: 14,
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    themeToggle: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(0,0,0,0.03)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    card: {
        borderRadius: 32,
        padding: 24,
        borderWidth: 1,
        elevation: 10,
        boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.1)',
        alignItems: 'center',
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 32,
    },
    imageWrapper: {
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 6,
        padding: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 80,
    },
    refreshBtn: {
        position: 'absolute',
        bottom: 4,
        right: 4,
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    inputGroup: {
        width: '100%',
        marginBottom: 32,
    },
    labelContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        paddingHorizontal: 4,
    },
    label: {
        fontSize: 16,
        fontWeight: '700',
    },
    charCount: {
        fontSize: 12,
        fontWeight: '500',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 64,
        borderRadius: 20,
        borderWidth: 1.5,
        paddingHorizontal: 16,
    },
    inputIcon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: 17,
        fontWeight: '500',
        paddingVertical: 10,
    },
    clearBtn: {
        padding: 4,
    },
    saveButton: {
        width: '100%',
        height: 64,
        borderRadius: 20,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        boxShadow: '0px 6px 12px rgba(37, 99, 235, 0.3)',
    },
    saveButtonDisabled: {
        backgroundColor: '#CBD5E1',
        shadowOpacity: 0,
        elevation: 0,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '800',
    },
    footerText: {
        textAlign: 'center',
        marginTop: 24,
        fontSize: 13,
        fontWeight: '500',
    }
});

export default Profile;
