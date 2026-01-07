import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Card, CardHeader } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import axiosInstance from '../utils/axiosInstance';



type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function Login({ navigation }: Props) {



    const [email, setEmail] = useState<string>('irfanusuf33@gmail.com');
    const [password, setPassword] = useState<string>('ester4424');


    const [loading, setLoading] = useState<boolean>(false);



    const handleLogin = async () => {
        if (loading) return
        try {
            setLoading(true)
            const formData = {
                email,
                password,
            };

            const res = await axiosInstance.post("/user/login",formData);

            if (res.status === 200 || res.status === 201) {

                // ✅ success toast / alert
                Alert.alert("Success", "Signup successful! Logging in...");

                setTimeout(() => {
                    navigation.navigate("Snake");
                }, 3000);
            }
        } catch (error: any) {
            console.error("Signup Error:", error);

            if (error.response) {
                // Backend returned error
                Alert.alert(
                    "Signup Failed",
                    error.response.data?.message || "Something went wrong"
                );
            } else if (error.request) {
                // Network issue
                Alert.alert(
                    "Network Error",
                    "Please check your internet connection"
                );
            } else {
                Alert.alert("Error", "Unexpected error occurred");
            }
        } finally {
            setLoading(false)
        }

    };


    return (
        <View style={styles.container}>
            <Card>
                <View>
                    <CardHeader
                        title="Register"
                        description="Welcome to devsOutreact , kindly login  here "
                    />


                    <Input
                        placeholder="Enter your Email"
                        value={email}
                        onChangeText={text => setEmail(text)}
                    />

                    <Input
                        placeholder="Enter your Password"
                        value={password}
                        onChangeText={text => setPassword(text)}
                        secureTextEntry={true}
                    />

                    <Button size="sm" text="Sign Up" onPress={handleLogin} />
                </View>
            </Card>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },

    text: {
        fontSize: 30,
    },
    button: {
        backgroundColor: 'blue',
    },
});
