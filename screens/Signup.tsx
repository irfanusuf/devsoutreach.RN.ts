import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, CardHeader } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import axios from 'axios';
import { Button } from '../components/ui/Button';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';



type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export default function SignUp({navigation} : Props) {



  const [username, setusername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleSignup = async () => {
    const formData = { username, email, password };


    if(formData.username === "irfanusuf33"){
        navigation.navigate("Snake")
        console.log("Logging In ..." , formData.username)
    }

    // const res = await axios.post('/user/register', formData);

    // if (res.status === 200) {
    //   return true;
    // } else {
    //   return false;
    // }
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
