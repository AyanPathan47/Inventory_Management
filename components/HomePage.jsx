import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, RefreshControl } from 'react-native'
import React, { useEffect, useState } from 'react'
import EditIcon from 'react-native-vector-icons/Feather';
import DeleteIcon from 'react-native-vector-icons/Feather';
import PackageIcon from 'react-native-vector-icons/Feather';
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import Loader from './Loader';
import axiosInstance from './api'

const HomePage = () => {
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [products, setProducts] = useState([])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('/api/product')
      console.log('Fetched products:', response.data)
      setProducts(response.data)
    } catch (error) {
      console.error('Error fetching products:', error)
      Alert.alert('Error', 'Failed to fetch products')
    } finally {
      setLoading(false)
    }
  }

  useFocusEffect(
    React.useCallback(() => {
      fetchProducts()
    }, [])
  )

  const handleDelete = (productId) => {
    console.log('Deleting product with ID:', productId)
    Alert.alert(
      'Delete Product',
      'Are you sure you want to delete this product?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true)
              await axiosInstance.delete(`/api/product/${productId}`)
              Alert.alert('Success', 'Product deleted successfully')
              fetchProducts() // Refresh the product list after deletion
            } catch (error) {
              console.error('Error deleting product:', error)
              Alert.alert('Error', 'Failed to delete product')
            }finally{
              setLoading(false)
            }
          },
        },
      ]
    )
  }

  return (
    <View style={styles.container}>
      {loading && <Loader />}
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.titleContainer}>
            <View>
              <Text style={styles.iconText}><PackageIcon name="package" size={27} color="white" /></Text>
            </View>
            <Text style={styles.headerTitle}> Inventory</Text>
          </View>
          <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('addProduct')}>
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor="#999"
          />
        </View>
        <Text style={styles.stockCount}>Total Products: {products.length}</Text>
      </View>

      {/* Product List */}
      <ScrollView
        style={styles.productList}
        contentContainerStyle={styles.productListContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              fetchProducts();
              setRefreshing(false);
            }}
            colors={['#4285f4']}
            progressBackgroundColor={'#dbe3f2ff'}
            progressViewOffset={80}
            tintColor={'#4285f4'}
          />
        }
      >
          {products.length === 0 ? (
            <View style={{ alignItems: 'center', marginTop: 60 }}>
              <Text style={{ fontSize: 18, color: '#4285f4', fontWeight: 'bold', marginBottom: 10 }}>No products available.</Text>
              <Text style={{ fontSize: 16, color: '#666', marginBottom: 20 }}>Add a product to get started!</Text>
              <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('addProduct')}>
                <Text style={styles.addButtonText}>+ Add Product</Text>
              </TouchableOpacity>
            </View>
          ) : (
            products.map((product) => (
              <View key={product._id} style={[styles.productCard]}>
                <View style={styles.productHeader}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('editProduct', { productId: product._id })}>
                      <Text style={styles.editIcon}><EditIcon name="edit-3" size={23} color='#4285f4' /></Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(product._id)}>
                      <Text style={styles.deleteIcon}><DeleteIcon name="trash-2" size={23} /></Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <Text style={styles.productDescription}>{product.description}</Text>

                <View style={styles.productFooter}>
                  <View style={styles.priceContainer}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'gray' }}>₹</Text>
                    <Text style={styles.price}>{product.price}</Text>
                  </View>
                  <View style={[
                    styles.stockBadge,
                    {
                      backgroundColor: product.quantity === 0
                        ? '#fee2e2'
                        : product.quantity <= 5
                          ? '#fef9c3'
                          : '#dcfce7',
                      paddingHorizontal: 20,
                      paddingVertical: 10,
                    }
                  ]}>
                    <Text style={[
                      styles.stockBadgeText,
                      {
                        color: product.quantity === 0
                          ? '#991b1b'
                          : product.quantity <= 5
                            ? '#854d0e'
                            : '#166534'
                      }
                    ]}>
                      Stock: {product.quantity}
                    </Text>
                  </View>
                </View>
              </View>
            )).reverse()
          )}
      </ScrollView>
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
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 30,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  iconText: {
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  addButton: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#4285f4',
    fontWeight: '600',
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
    color: '#999',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  productList: {
    flex: 1,
    padding: 20,
  },
  productListContent: {
    paddingBottom: 30,
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  productName: {
    fontSize: 25,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    padding: 8,
  },
  deleteButton: {
    padding: 8,
  },
  editIcon: {
    fontSize: 16,
  },
  deleteIcon: {
    fontSize: 16,
    color: '#ff4444',
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 50,

  },
  stockBadgeText: {
    fontSize: 15,
    fontWeight: '700',
  },
  stockCount: {
    marginTop: 10,
    fontSize: 14,
    color: 'white',
  },
})

export default HomePage