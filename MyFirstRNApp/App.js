import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Button,
  Alert,
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  RefreshControl,
  SectionList,
  Switch,
  TextInput,
  VirtualizedList,
  TouchableHighlight,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StatusBar,
} from 'react-native';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [timesPressed, setTimesPressed] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [text, onChangeText] = useState('');
  const [titleText, setTitleText] = useState("Bird's Nest");
  const [touchHighlight, setTouchHighlight] = useState(0);
  const [touchOpacity, setTouchOpacity] = useState(0);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  const flatListData = [
    { id: '1', title: 'First Item' },
    { id: '2', title: 'Second Item' },
    { id: '3', title: 'Third Item' },
  ];

  const sectionListData = [
    { title: 'Main dishes', data: ['Pizza', 'Burger', 'Risotto'] },
    { title: 'Sides', data: ['French Fries', 'Onion Rings'] },
    { title: 'Drinks', data: ['Water', 'Coke', 'Beer'] },
  ];

  const getItem = (_data, index) => ({
    id: Math.random().toString(12).substring(0),
    title: `Item ${index + 1}`,
  });

  const getItemCount = (_data) => 20;

  return (
    <View style={styles.container}>
      <View style={styles.headerBar}>
        <Text style={styles.headerText}>Component Gallery</Text>
        <Text style={styles.subHeaderText}>Grid Layout Design</Text>
      </View>
      
      <ScrollView
        style={styles.scrollArea}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        
        <View style={styles.gridRow}>
          <View style={styles.gridCard}>
            <Text style={styles.cardHeader}>ActivityIndicator</Text>
            <View style={styles.centerContent}>
              <ActivityIndicator size="large" color="#10b981" />
            </View>
          </View>
          
          <View style={styles.gridCard}>
            <Text style={styles.cardHeader}>Switch</Text>
            <View style={styles.centerContent}>
              <Switch
                trackColor={{ false: '#d1d5db', true: '#10b981' }}
                thumbColor={isEnabled ? '#ffffff' : '#f3f4f6'}
                onValueChange={toggleSwitch}
                value={isEnabled}
              />
              <Text style={styles.statusText}>{isEnabled ? 'ON' : 'OFF'}</Text>
            </View>
          </View>
        </View>

        <View style={styles.fullCard}>
          <Text style={styles.cardHeader}>Buttons</Text>
          <View style={styles.buttonContainer}>
            <View style={styles.buttonWrapper}>
              <Button title="Primary" onPress={() => Alert.alert('Primary')} color="#3b82f6" />
            </View>
            <View style={styles.buttonWrapper}>
              <Button title="Success" onPress={() => Alert.alert('Success')} color="#10b981" />
            </View>
            <View style={styles.buttonWrapper}>
              <Button title="Danger" onPress={() => Alert.alert('Danger')} color="#ef4444" />
            </View>
          </View>
        </View>

        <View style={styles.fullCard}>
          <Text style={styles.cardHeader}>TextInput</Text>
          <TextInput
            style={styles.textField}
            onChangeText={onChangeText}
            value={text}
            placeholder="Enter text here..."
            placeholderTextColor="#9ca3af"
          />
        </View>

        <View style={styles.gridRow}>
          <View style={styles.gridCard}>
            <Text style={styles.cardHeader}>Pressable</Text>
            <Pressable
              onPress={() => setTimesPressed(current => current + 1)}
              style={({ pressed }) => [
                styles.pressButton,
                { opacity: pressed ? 0.6 : 1 }
              ]}>
              <Text style={styles.pressText}>Tap Me</Text>
            </Pressable>
            <Text style={styles.countText}>{timesPressed}x</Text>
          </View>
          
          <View style={styles.gridCard}>
            <Text style={styles.cardHeader}>Modal</Text>
            <Pressable
              style={styles.modalTrigger}
              onPress={() => setModalVisible(true)}>
              <Text style={styles.triggerText}>Open</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.fullCard}>
          <Text style={styles.cardHeader}>FlatList</Text>
          <FlatList
            data={flatListData}
            renderItem={({ item }) => (
              <View style={styles.listRow}>
                <Text style={styles.listItemText}>{item.title}</Text>
              </View>
            )}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        </View>

        <View style={styles.fullCard}>
          <Text style={styles.cardHeader}>Touchable Components</Text>
          <TouchableHighlight
            style={styles.touchItem}
            onPress={() => setTouchHighlight(touchHighlight + 1)}
            underlayColor="#d1fae5">
            <Text style={styles.touchLabel}>TouchableHighlight ({touchHighlight})</Text>
          </TouchableHighlight>
          
          <TouchableOpacity
            style={[styles.touchItem, { marginTop: 10 }]}
            onPress={() => setTouchOpacity(touchOpacity + 1)}>
            <Text style={styles.touchLabel}>TouchableOpacity ({touchOpacity})</Text>
          </TouchableOpacity>
          
          <TouchableWithoutFeedback onPress={() => Alert.alert('Pressed!')}>
            <View style={[styles.touchItem, { marginTop: 10 }]}>
              <Text style={styles.touchLabel}>TouchableWithoutFeedback</Text>
            </View>
          </TouchableWithoutFeedback>
        </View>

        <View style={styles.fullCard}>
          <Text style={styles.cardHeader}>SectionList</Text>
          <SectionList
            sections={sectionListData}
            keyExtractor={(item, index) => item + index}
            renderItem={({ item }) => (
              <View style={styles.sectionRow}>
                <Text style={styles.sectionItemText}>{item}</Text>
              </View>
            )}
            renderSectionHeader={({ section: { title } }) => (
              <Text style={styles.sectionTitle}>{title}</Text>
            )}
            scrollEnabled={false}
          />
        </View>

        <View style={styles.fullCard}>
          <Text style={styles.cardHeader}>Flex Layout</Text>
          <View style={styles.flexContainer}>
            <View style={[styles.flexBox, { backgroundColor: '#3b82f6' }]} />
            <View style={[styles.flexBox, { backgroundColor: '#10b981' }]} />
            <View style={[styles.flexBox, { backgroundColor: '#f59e0b' }]} />
          </View>
        </View>

        <View style={styles.fullCard}>
          <Text style={styles.cardHeader}>VirtualizedList</Text>
          <VirtualizedList
            data={null}
            initialNumToRender={3}
            renderItem={({ item }) => (
              <View style={styles.virtualRow}>
                <Text style={styles.virtualText}>{item.title}</Text>
              </View>
            )}
            keyExtractor={item => item.id}
            getItemCount={getItemCount}
            getItem={getItem}
            style={{ height: 250 }}
          />
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Modal Window</Text>
            <Text style={styles.modalBody}>This is a modal popup!</Text>
            <Pressable
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}>
              <Text style={styles.closeBtnText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  headerBar: {
    backgroundColor: '#059669',
    paddingTop: StatusBar.currentHeight + 20 || 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subHeaderText: {
    fontSize: 14,
    color: '#d1fae5',
    marginTop: 5,
  },
  scrollArea: {
    flex: 1,
    padding: 15,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 15,
  },
  gridCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  fullCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 15,
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  statusText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  buttonContainer: {
    gap: 10,
  },
  buttonWrapper: {
    marginBottom: 5,
  },
  textField: {
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9fafb',
  },
  pressButton: {
    backgroundColor: '#3b82f6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  pressText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  countText: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 14,
    color: '#6b7280',
  },
  modalTrigger: {
    backgroundColor: '#8b5cf6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  triggerText: {
    color: 'white',
    fontWeight: 'bold',
  },
  listRow: {
    backgroundColor: '#f3f4f6',
    padding: 15,
    borderRadius: 8,
    marginBottom: 8,
  },
  listItemText: {
    fontSize: 15,
    color: '#374151',
  },
  touchItem: {
    backgroundColor: '#ecfdf5',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#10b981',
  },
  touchLabel: {
    fontSize: 15,
    color: '#047857',
    fontWeight: '500',
  },
  sectionRow: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    marginBottom: 5,
    borderRadius: 6,
  },
  sectionItemText: {
    fontSize: 14,
    color: '#374151',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
    marginTop: 10,
    marginBottom: 8,
  },
  flexContainer: {
    flexDirection: 'row',
    height: 100,
    gap: 10,
  },
  flexBox: {
    flex: 1,
    borderRadius: 8,
  },
  virtualRow: {
    backgroundColor: '#f3f4f6',
    padding: 15,
    marginBottom: 8,
    borderRadius: 8,
  },
  virtualText: {
    fontSize: 15,
    color: '#374151',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 30,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1f2937',
  },
  modalBody: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 25,
    textAlign: 'center',
  },
  closeBtn: {
    backgroundColor: '#059669',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  closeBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});