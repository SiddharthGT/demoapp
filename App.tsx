import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { View, Text, Image, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const App = () => {
  return (
  //   <View style={styles.container}>
  //     <AppNavigator/>
  //     {/* //Home Screen//
  //     <View style={{flexDirection:"row", gap:30}}>
  //     <Icon name="home" size={30} color={"black"} />
  //     <Image source={require('./assets/images/logo.png')} style={styles.logo}/>
  //     </View> */}
  //      {/* <Image source={require('./assets/images/Biglogo.png') } style={styles.mainlogo}/> */}
  //     //Signup Screen//
  //     {/* <Image source={require('./assets/images/logo.png')} style={styles.biglogo}/>
  //     <Image source={require('./assets/images/Group.png')} style={styles.logo}/>
  //     <View style={styles.inputContainer}>
  //         <Image source={require('./assets/images/phonecall.png')} style={styles.icon} />
  //           <TextInput
  //             style={styles.input}
  //             maxLength={12}
  //             placeholder="+91 1234567890"
  //             keyboardType="phone-pad"
  //             placeholderTextColor="#888"
  //           />
  //     </View>
  //     <TouchableOpacity style={styles.SendOTP}>
  //         <Text style={styles.buttonText}>Send OTP</Text>
  //       </TouchableOpacity>
  //     <Text style={styles.subText}>
  //       Already have an Account?
  //       <Text style={styles.linktext}>Sign in</Text>
  //     </Text> */}
  //     //OTP Screen//
  //     {/* <Image source={require('./assets/images/logo.png')} style={styles.biglogo}/>
  //     <Image source={require('./assets/images/Group.png')} style={styles.logo}/>
  //     <View style={styles.inputContainer}>
  //         <Image source={require('./assets/images/phonecall.png')} style={styles.icon} />
  //           <TextInput
  //             style={styles.input}
  //             maxLength={4}
  //             placeholder="Enter the 4 didgit OTP"
  //             keyboardType="phone-pad"
  //             placeholderTextColor="#888"
  //           />
  //     </View>
  //     <Text style={styles.otptext}>Resend OTP</Text>
  //     <TouchableOpacity style={styles.button}>
  //         <Text style={styles.buttonText}>Login</Text>
  //     </TouchableOpacity>
  //     <Text style={styles.subText}>
  //       Already have an Account?
  //       <Text style={styles.linktext}>Sign in</Text>
  //     </Text> */}
  //     //UserInfo Screen//
  //     {/*<Image source={require('./assets/images/logo.png')} style={styles.biglogo}/>
  //     <View style={styles.inputContainer}>
  //         <Image source={require('./assets/images/Profile.png')} style={styles.icon} />
  //           <TextInput
  //             style={styles.input}
  //             maxLength={20}
  //             placeholder="Full Name"
  //             keyboardType="default"
  //             placeholderTextColor="#888"
  //           />
  //     </View>
  //     <View style={styles.inputContainer}>
  //         <Image source={require('./assets/images/Profile.png')} style={styles.icon} />
  //           <TextInput
  //             style={styles.input}
  //             maxLength={20}
  //             placeholder="Full Name"
  //             keyboardType="default"
  //             placeholderTextColor="#888"
  //           />
  //     </View>
  //     <View style={styles.inputpassword}>
  //         <Image source={require('./assets/images/Lock.png')} style={styles.icon} />
  //           <TextInput
  //             style={styles.input}
  //             maxLength={20}
  //             placeholder="Your Password"
  //             keyboardType="default"
  //             placeholderTextColor="#888"
  //           />
  //           <Image source={require('./assets/images/hide.png')} style={styles.icon} />
  //     </View>
  //     <Text style={styles.otptext}>Forget Password?</Text>
  //     <TouchableOpacity style={styles.button}>
  //         <Text style={styles.buttonText}>LOG IN</Text>
  //     </TouchableOpacity>
  //     <Text style={styles.subText}>
  //       Can't have an Account?
  //       <Text style={styles.linktext}>  Sign Up</Text>
  //     </Text>*/}
  //   //Login Screen//
  //  {/* <Image source={require('./assets/images/logo.png')} style={styles.biglogo}/>
  //   <View style={styles.inputuser}>
  //         <Image source={require('./assets/images/Mail.png')} style={styles.icon} />
  //           <TextInput
  //             style={styles.input}
  //             maxLength={20}
  //             placeholder="abc@email.com"
  //             keyboardType="email-address"
  //             placeholderTextColor="#888"
  //           />
  //     </View>
  //     <View style={styles.inputContainer}>
  //         <Image source={require('./assets/images/Lock.png')} style={styles.icon} />
  //           <TextInput
  //             style={styles.input}
  //             maxLength={20}
  //             placeholder="Your Password"
  //             keyboardType="visible-password"
  //             placeholderTextColor="#888"
  //           />
  //           <Image source={require('./assets/images/hide.png')} style={styles.icon} />
  //     </View>
  //     <Text style={styles.otptext}>Forget Password?</Text>
  //     <TouchableOpacity style={styles.button}>
  //         <Text style={styles.buttonText}>LOG IN</Text>
  //     </TouchableOpacity>
  //     <Text style={styles.subText}>
  //       Can't have an Account?
  //       <Text style={styles.linktext}>  Sign Up</Text>
  //     </Text> */}
      
  //   </View>
  <AppNavigator/>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  mainlogo:{
    justifyContent: "center", // Aligns content vertically
    alignItems: "center", // Aligns content horizontally
    width: 314,
    height: 269,
    marginVertical: 250,
  },
  biglogo:{
    width: 314,
    height: 269,
    resizeMode: 'contain',
    marginVertical: 2,
  },
  logo:{
    width: 302.01,
    height: 205,
    resizeMode: 'contain',
    marginVertical: 10,
    
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 20,
    marginVertical: 10,
    width: 317,
    height: 56,
    backgroundColor: '#fff',
    
  },
  inputpassword: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 20,
    marginTop: 60,
    width: 317,
    height: 56,
    backgroundColor: '#fff',
    
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 10,
    resizeMode: 'contain',
  },
  SendOTP: {
    backgroundColor: '#006997',
    borderRadius: 10,
    width: 299,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#006997',
    borderRadius: 10,
    width: 299,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'fonts.regular',
  },
  otptext: {
    color: '#006997',
    fontSize: 16,
    marginTop: 10,
    alignSelf: 'flex-end',
    fontFamily: 'fonts.ptsans',
    marginRight: 60,
    marginBottom: 20,
  }
,
  linktext: {
    color: '#0077b6',
    fontWeight: 'bold',
  },
  inputuser:{
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 20,
    marginVertical: 10,
    width: 317,
    height: 56,
    backgroundColor: '#fff',
    marginTop: 80,
  },
  text: {
    fontSize: 24,
    fontWeight: '300',
    color: 'black',
  },
  subText: {
    fontSize: 16,
    color: 'gray',
    marginTop: 10,
  },
});

export default App;
