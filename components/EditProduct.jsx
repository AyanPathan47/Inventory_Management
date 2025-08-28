import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native'
import React, { useState, useEffect } from 'react'
import BackArrowIcon from 'react-native-vector-icons/Ionicons';
import SaveIcon from 'react-native-vector-icons/Feather';
import { useNavigation, useRoute } from '@react-navigation/native'
import Loader from './Loader';
import axiosInstance from './api'

const EditProduct = () => {
    const navigation = useNavigation()
    const route = useRoute()
    const [loading, setLoading] = useState(false)
    const { productId } = route.params

    const [product, setProduct] = useState({
        name: '',
        description: '',
        price: '',
        quantity: ''
    })

    const fetchProductDetails = async () => {
        try {
            setLoading(true)
            const response = await axiosInstance.get(`/api/product/${productId}`)
            console.log('Fetched product:', response.data)
            
            // Ensure price and quantity are strings for TextInput compatibility
            const fetchedProduct = {
                ...response.data,
                price: String(response.data.price || ''),
                quantity: String(response.data.quantity || '')
            }
            setProduct(fetchedProduct)
        } catch (error) {
            console.error('Error fetching product:', error)
            Alert.alert('Error', 'Failed to fetch product details')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProductDetails()
    }, [])

    const handleEdit = async () => {
        // Convert to strings for validation, then back to numbers for API
        const priceStr = String(product.price || '');
        const quantityStr = String(product.quantity || '');

        if (!priceStr.trim() || !quantityStr.trim()) {
            Alert.alert('Validation Error', 'Please fill in all required fields')
            return
        }

        // Validate that price and quantity are valid numbers and greater than 0
        const priceNum = parseFloat(priceStr);
        const quantityNum = parseInt(quantityStr);

        if (isNaN(priceNum) || priceNum <= 0) {
            Alert.alert('Validation Error', 'Price must be greater than 0')
            return
        }

        if (isNaN(quantityNum) || quantityNum <= 0) {
            Alert.alert('Validation Error', 'Stock must be greater than 0')
            return
        }

        try {
            console.log('Editing product with ID:', productId)
            const updatedProduct = {
                ...product,
                price: priceNum,
                quantity: quantityNum
            }
            console.log('Product data:', updatedProduct)
            setLoading(true)
            const response = await axiosInstance.put(`/api/product/${productId}`, updatedProduct)
            console.log('Updated product:', response.data)
            Alert.alert('Success', 'Product updated successfully')
            navigation.goBack()
        } catch (error) {
            console.error('Error updating product:', error)
            const errorMessage = error.response?.data?.message || error.message || 'Failed to update product'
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
                <Text style={styles.headerTitle}>Edit Product</Text>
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
                    editable={false}
                    placeholder={`${product.name || "Product"}`}
                    placeholderTextColor="#999"
                    onChangeText={(text) => setProduct({ ...product, name: text })}
                />
            </View>

            {/* Description */}
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Description <Text style={styles.required}>*</Text></Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder={`${product.description || "Description"}`}
                    editable={false}
                    placeholderTextColor="#999"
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
                        value={String(product.price || '')}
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
                        value={String(product.quantity || '')}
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

            <TouchableOpacity style={styles.saveButton} onPress={handleEdit}>
                <Text style={styles.saveIcon}><SaveIcon name="save" size={20} color="white" /></Text>
                <Text style={styles.saveText}>Update</Text>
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

export default EditProduct
