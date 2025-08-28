import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native'
import React, { useState } from 'react'
import BackArrowIcon from 'react-native-vector-icons/Ionicons';
import SaveIcon from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native'
import Loader from './Loader';
import axiosInstance from './api'

const AddProduct = () => {
  const navigation = useNavigation()
  const [loading, setLoading] = useState(false)
  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    quantity: ''
  })

  const handleSave = async () => {
    if (!product.name.trim() || !product.description.trim() || !product.price.trim() || !product.quantity.trim()) {
      Alert.alert('Validation Error', 'Please fill in all required fields')
      return
    }

    // Validate price and quantity must be greater than 0
    const priceNum = parseFloat(product.price);
    const quantityNum = parseInt(product.quantity);
    if (isNaN(priceNum) || priceNum <= 0) {
      Alert.alert('Validation Error', 'Price must be greater than 0')
      return;
    }
    if (isNaN(quantityNum) || quantityNum <= 0) {
      Alert.alert('Validation Error', 'Stock must be greater than 0')
      return;
    }

    try {
      setLoading(true)
      await axiosInstance.post('/api/product', {
        ...product,
        price: priceNum,
        quantity: quantityNum
      })
      Alert.alert('Success', 'Product saved successfully')
      navigation.navigate('home')
    } catch (error) {
      console.error('Error saving product:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save product'
      Alert.alert('Error', errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    navigation.goBack()
  }

  return (
    <View style={styles.container}>
      {loading && <Loader />}
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}><BackArrowIcon name="arrow-back" size={24} color="white" /></Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Product</Text>
        </View>
      </View>

      {/* Form */}
      <ScrollView style={styles.formContainer}>
        {/* Product Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Product Name <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Enter product name"
            placeholderTextColor="#999"
            value={product.name}
            onChangeText={(text) => setProduct({ ...product, name: text })}
          />
        </View>

        {/* Description */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter product description"
            placeholderTextColor="#999"
            value={product.description}
            onChangeText={(text) => setProduct({ ...product, description: text })}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Price and Stock Row */}
        <View style={styles.rowContainer}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>
              Price <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="0.00"
              placeholderTextColor="#999"
              value={product.price}
              onChangeText={(text) => setProduct({ ...product, price: text })}
              keyboardType="numeric"
            />
          </View>

          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>
              Quantity <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor="#999"
              value={product.quantity}
              onChangeText={(text) => setProduct({ ...product, quantity: text })}
              keyboardType="numeric"
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelIcon}>✕</Text>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveIcon}><SaveIcon name="save" size={20} color="white" /></Text>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4285f4',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  backIcon: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  formContainer: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  required: {
    color: '#ff4444',
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  halfWidth: {
    flex: 1,
  },
  bottomActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 15,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  cancelButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  cancelText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666',
  },
  saveButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    backgroundColor: '#4285f4',
    borderRadius: 8,
  },
  saveIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  saveText: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
})

export default AddProduct
