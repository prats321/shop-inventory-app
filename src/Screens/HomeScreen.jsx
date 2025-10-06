import { StyleSheet, Text, View , Pressable} from 'react-native'
import React, { useState } from 'react'
import AllItems from './AllItems'
import CreateScreen from './CreateScreen'

const data = [
    {id:1 , name : "Wheat" , stock: 25 , unit : "kg"},
    {id:2 , name : "Rice" , stock: 50 , unit : "kg"},
    {id:3 , name : "Jowar" , stock: 15 , unit : "kg"},
    {id:4 , name : "Bajra" , stock: 8 , unit : "kg"},
    {id:5 , name : "Groundnut" , stock: 15 , unit : "kg"},
    {id:6 , name : "Sugar" , stock: 2 , unit : "kg"}
]


const HomeScreen = () => {
  const [view, setView] = useState(0)
  const [data, setdata] = useState([
    {id:1 , name : "Wheat" , stock: 25 , unit : "kg"},
    {id:2 , name : "Rice" , stock: 50 , unit : "kg"},
    {id:3 , name : "Jowar" , stock: 15 , unit : "kg"},
    {id:4 , name : "Bajra" , stock: 8 , unit : "kg"},
    {id:5 , name : "Groundnut" , stock: 15 , unit : "kg"},
    {id:6 , name : "Sugar" , stock: 2 , unit : "kg"}
])

  return (
    <View style={styles.container}>
      <Text style={styles.textMain}>Shop Inventory App</Text>

      <View style={styles.buttonContainer}>
        <Pressable style={[styles.button, view === 0 ? {backgroundColor:"#0e5e16ff"} : null ]} onPress={()=>setView(0)}>
            <Text style={[styles.btnText, view === 0 ? {color:"white"} : null ]}>All Items</Text>
        </Pressable>
        <Pressable style={[styles.button, view === 1 ? {backgroundColor:"#0e5e16ff"} : null ]} onPress={()=>setView(1)}>
            <Text style={[styles.btnText, view === 1 ? {color:"white"} : null ]}>Low Stocks</Text>
        </Pressable>
        <Pressable style={[styles.button, view === 2 ? {backgroundColor:"#086311ff"} : null ]} onPress={()=>setView(2)}>
            <Text style={[styles.btnText, view === 2 ? {color:"white"} : null ]}>Create</Text>
        </Pressable>
      </View>

      {view === 0 && <AllItems data={data}/>}
      {view === 1 && <AllItems data={data.filter((item)=>item.stock < 10)} />}
      {view === 2 && <CreateScreen data={data} setdata={setdata}/>}
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container:{
    width:'100%' ,
    height:'100%',
    padding:'5%',
    paddingTop:'15%',
    backgroundColor:'#ffffffff',
  },
  textMain:{
    fontSize:35,
    fontWeight:"bold",
    color:"#0c0c0cff",
    paddingBottom:20,
    paddingLeft:55
  },
  buttonContainer:{
    flexDirection:'row',
    gap:10,
    marginVertical:10,
  },
  button:{
    paddingVertical:9,
    paddingHorizontal:18,
    borderRadius:50,
    borderWidth:2,
    borderColor:"#0e5e16ff"
  },
  btnText:{
    color:"green",
    fontSize:16
  }
})