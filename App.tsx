import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Card, CardHeader } from './components/ui/Card';
import axios, { AxiosResponse } from 'axios';

export default function App() {



  const [username, setusername] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")



  const handleLogin = async() : Promise<boolean> => {
    const formData = { username, email, password }

    const res = await axios.post("/user/register" , formData)

    if(res.status === 200){
      return true
    }else{
      return false 
    }
  

  }



  return (

    <View style={styles.container}>


      <Card>
        <View>

          <CardHeader title='Register' description='Welcome to devsOutreact , kindly Create Your Account here ' />

          <Input
            placeholder='Enter your username'
            value={username}
            onChangeText={(text) => setusername(text)}
          />

          <Input
            placeholder='Enter your Email'
            value={email}
            onChangeText={(text) => setEmail(text)}
          />

          <Input
            placeholder='Enter your Password'
            value={password}
            onChangeText={(text) => setPassword(text)}
            secureTextEntry={true}
          />

          <Button  size='sm' text='Sign Up' onPress={handleLogin} />
        </View>


      </Card>






      <StatusBar style="auto" />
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

    fontSize: 30
  }
  ,
  button: {
    backgroundColor: "blue"

  }
});
