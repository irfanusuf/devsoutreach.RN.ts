import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Card, CardHeader } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import axiosInstance from '../utils/axiosInstance';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export default function SignUp({ navigation }: Props) {
  const [username, setusername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);

  const handleSignup = async () => {
    if (loading) return;
    try {
      setLoading(true);
      const formData = {
        username,
        email,
        password,
      };

      const res = await axiosInstance.post('/user/register', formData, {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      });

      if (res.status === 200 || res.status === 201) {
        console.log('Logging In...', formData.username);

        // ✅ success toast / alert
        Alert.alert('Success', 'Signup successful! Logging in...');

        setTimeout(() => {
          navigation.navigate('Snake');
        }, 3000);
      }
    } catch (error: any) {
      console.error('Signup Error:', error);

      if (error.response) {
        // Backend returned error
        Alert.alert(
          'Signup Failed',
          error.response.data?.message || 'Something went wrong',
        );
      } else if (error.request) {
        // Network issue
        Alert.alert('Network Error', 'Please check your internet connection');
      } else {
        Alert.alert('Error', 'Unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card>
        <View>
          <CardHeader
            title="Register"
            description="Welcome to devsOutreact , kindly Create Your Account here "
          />

          <Input
            placeholder="Enter your username"
            value={username}
            onChangeText={text => setusername(text)}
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

          <Text>
            {' '}
            If already an account{' '}
            <Text
              onPress={() => {
                navigation.navigate('Login');
              }}
            >
              Login Here{' '}
            </Text>{' '}
          </Text>

          <Button size="sm" text="Sign Up" onPress={handleSignup} />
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
