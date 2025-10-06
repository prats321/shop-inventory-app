import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
} from 'react-native';

const CreateScreen = ({ data, setdata }) => {
  const [itemName, setitemName] = useState('');
  const [stockAmt, setStockAmt] = useState('');
  const [isEdit, setisEdit] = useState(false);
  const [editItemid, seteditItemid] = useState(null);
  const [error, setError] = useState('');

//   Validation function
  const validateItem = () => {
    if (!itemName.trim()) {
      setError('Please enter an item name.');
      return false;
    }
    if (!stockAmt.trim()) {
      setError('Please enter stock quantity.');
      return false;
    }
    if (isNaN(stockAmt)) {
      setError('Stock quantity must be a number.');
      return false;
    }
    setError('');
    return true;
  };

//   Adding function

  const addItemHandler = () => {
    if (!validateItem()) return;    //Validation check
    const newItem = {
      id: Date.now(),
      name: itemName,
      stock: stockAmt,
    };
    setdata([...data, newItem]);
    setitemName('');
    setStockAmt('');
    setisEdit(false);
  };

//   Deleting Function
  const deleteHandler = id => {
    setdata(data.filter(item => id !== item.id));
  };

//   Editing Function
  const editHandler = item => {
    setisEdit(true);
    setitemName(item.name);
    seteditItemid(item.id);
  };

//   Update Function
  const updateHandler = () => {
    if (!validateItem()) return;
    setdata(
      data.map(item =>
        item.id === editItemid
          ? { ...item, name: itemName, stock: stockAmt }
          : item,
      ),
    );
  };


  return (
    <View style={styles.container}>
      {/* Add code */}
      <TextInput
        placeholder="Enter Item name"
        placeholderTextColor="#908e8eff"
        style={styles.input}
        value={itemName}
        onChangeText={item => setitemName(item)}
      />
      <TextInput
        placeholder="Enter Stock Quantity"
        placeholderTextColor="#908e8eff"
        style={styles.input}
        value={stockAmt}
        onChangeText={stock => setStockAmt(stock)}
      />
      <Pressable
        style={styles.button}
        onPress={() => {
          isEdit ? updateHandler() : addItemHandler();
        }}
      >
        <Text style={styles.btnTxt}>
          {isEdit ? 'EDIT ITEM IN STOCK' : 'ADD ITEM IN STOCK'}
        </Text>
      </Pressable>

      {/* lists data  */}
      <View style={{ marginTop: 20 }}>
        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemContainer,
                {
                  backgroundColor: item.stock < 10 ? '#fabcbcff' : '#caf69cff',
                },
              ]}
            >
              <Text style={styles.itemText}>{item.name}</Text>
              <View style={{ flexDirection: 'row', gap: 20 }}>
                <Text style={styles.itemText}>{item.stock}</Text>
                <Pressable onPress={() => editHandler(item)}>
                  <Text style={styles.itemText}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => deleteHandler(item.id)}>
                  <Text style={styles.itemText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 15 }}
        />
      </View>
    </View>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({
  container: {
    paddingVertical: '4%',
    paddingHorizontal: '2%',
    gap: 10,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#0e5e16ff',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 14,
  },
  button: {
    borderWidth: 1.5,
    borderColor: '#0e5e16ff',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 14,
    backgroundColor: '#0e5e16ff',
    alignItems: 'center',
  },
  btnTxt: {
    color: 'white',
    fontSize: 15,
    fontWeight: 500,
  },

  headingText: {
    fontSize: 20,
    fontWeight: 500,
    paddingVertical: 15,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 10,
  },
  itemText: {
    fontSize: 18,
  },
});
