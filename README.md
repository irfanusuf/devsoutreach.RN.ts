🔌 Step 1: Connect Device via USB (initially)
Run the following to make the device listen for TCP/IP over Wi-Fi:


adb tcpip 5555



📲 Step 2: Get Your Device IP Address
On your phone:

Go to Settings > About phone > Status > IP address, or

Use this command via USB:


adb shell ip route

You already have the device IP over Wi-Fi: 192.168.29.26




Step 3 :

adb connect 192.168.29.26:5555
your device will be connected to the ip address above via wifi
then remove usb 



Step 4:

Find laptop IP 

ip addr | grep inet    or   hostname -I


Shake the device (or use adb shell input keyevent 82)

Go to Dev Settings → Debug server host & port for device

Enter this exactly:


192.168.29.184:8081



some more adb commands 

adb disconnect
adb kill-server
adb start-server