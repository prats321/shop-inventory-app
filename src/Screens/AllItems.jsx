import { StyleSheet, Text, View, FlatList } from 'react-native';


const AllItems = ({data}) => {
  return (
    <View>
      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>Item</Text>
        <Text style={styles.headingText}>Quantity</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <View style={[styles.itemContainer , {backgroundColor: item.stock < 10 ? '#fabcbcff' : '#caf69cff'}]}>
            <Text style={styles.itemText}>{item.name}</Text>
            <Text style={styles.itemText}>{item.stock}</Text>
          </View>
        )}
        contentContainerStyle={{gap:15}}
      />

    </View>
  );
};

export default AllItems;

const styles = StyleSheet.create({
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
  },
  headingText: {
    fontSize: 20,
    fontWeight: 500,
    paddingVertical:15,
  },
  itemContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
    paddingVertical:10,
    borderRadius:10
  },
  itemText:{
    fontSize:18
  }
});
