import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import ComputerIcon from '@mui/icons-material/Computer';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
const personalDevices = [
  {
    deviceName: 'MacBook Air 13',
    deviceDetails: ['芯片:Apple M4', '内存容量:16GB', '硬盘容量:512GB', '屏幕大小:13英寸', '分辨率:2560*1664'],
    deviceLink : '/BlogPage/BlogPage1x0',
    iconElement: <LaptopMacIcon sx={{fontSize:'8rem'}}/>
  },
  {
    deviceName: 'ROG Zephyrus G16',
    deviceDetails: ['CPU:i9 13900h', 'GPU:RTX 4060', '内存:32gb', '硬盘容量:3TB', '屏幕大小:16英寸', '分辨率:2560*1600'],
    // deviceLink : '/',
    iconElement: <ComputerIcon sx={{fontSize:'8rem'}}/>
  },
  {
    deviceName: 'iPhone 17',
    deviceDetails: ['芯片:Apple A19', '内存容量:8GB', '硬盘容量:256GB', '屏幕大小:6.3英寸', '分辨率:2556*1179'],
    deviceLink : '/BlogPage/BlogPage1x1',
    iconElement: <PhoneIphoneIcon sx={{fontSize:'8rem'}}/>
  },

]

export default personalDevices;