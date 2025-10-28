import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, ActivityIndicator, Animated, PanResponder, Dimensions, TouchableOpacity, Image } from 'react-native';
import * as Location from 'expo-location';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { FontAwesome } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function App({ navigation }) { // Adicionando a prop navigation
    const [location, setLocation] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);
    const [route, setRoute] = useState([]);
    const [distance, setDistance] = useState(15);
    const [time, setTime] = useState(25);
    const progress = 0.15;

    const destination = {
        latitude: -23.54,
        longitude: -46.36,
    };

    const pan = useRef(new Animated.ValueXY({ x: 0, y: screenHeight * 0.95 })).current;
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permissão para acessar localização negada.');
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
            calculateRoute(location.coords, destination);
        })();
    }, []);

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                setIsDragging(true);
                pan.setOffset({ x: pan.x._value, y: pan.y._value });
                pan.setValue({ x: 0, y: 0 });
            },
            onPanResponderMove: Animated.event(
                [null, { dy: pan.y }],
                { useNativeDriver: false }
            ),
            onPanResponderRelease: (e, { dy }) => {
                setIsDragging(false);
                pan.flattenOffset();

                  if (dy < -50) {
                    Animated.spring(pan, {
                        toValue: { x: 0, y: 150 }, 
                        useNativeDriver: true,
                    }).start();
                } else {
                    Animated.spring(pan, {
                        toValue: { x: 0, y: 550 }, 
                        useNativeDriver: true,
                    }).start();
                }
            },
        })
    ).current;


    if (errorMsg) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
        );
    }

    if (!location) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back-outline" size={24} color="black" marginTop={25} />
                </TouchableOpacity>
                <Text style={styles.headerText}>Rotas</Text>
            </View>

            <MapView
                style={styles.map}
                initialRegion={{
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    latitudeDelta: 0.1,
                    longitudeDelta: 0.1,
                }}
                showsUserLocation={true}
                showsMyLocationButton={true}
            >
                <Marker
                    coordinate={destination}
                    title="Destino"
                    description="Local de destino"
                >
                    <FontAwesome name="flag" size={40} color="red" />
                </Marker>
                <Marker
                    coordinate={location.coords}
                    title="Você está aqui"
                    description="Local atual"
                >
                    <FontAwesome name="map-marker" size={40} color="blue" />
                </Marker>
                {route.length > 0 && (
                    <Polyline coordinates={route} strokeWidth={4} strokeColor="blue" />
                )}
            </MapView>

            <Animated.View
                style={[
                    styles.navigationPanel,
                    {
                        transform: [{ translateY: pan.y }],
                    },
                ]}
                {...panResponder.panHandlers}
            >
                <View style={styles.dragHandle} />
                <Text style={styles.routeText}>A caminho de: <Text style={styles.highlight}>• Fellipe</Text></Text>
                <Text style={styles.timeText}>{time} min ({distance} km)</Text>

                <View style={styles.progressBarContainer}>
                    <View style={styles.progressBar}>
                        <View style={[styles.progress, { width: `${progress * 100}%` }]} />
                    </View>
                    <View style={[styles.progressIndicator, { left: `${progress * 100}%` }]}>
                        <Image source={require('./assets/Vector.png')} style={styles.arrow} />
                        <Text style={styles.progressText}>{Math.round(progress * 100)}%</Text>
                    </View>
                </View>

                <View style={styles.detailsContainer}>
                    <View style={styles.nextContainer}>
                        <View style={styles.boxProximos}>
                            <Text style={styles.subheading}>Próximos:</Text>
                            {['Micael', 'Vitória', 'Samuel', 'Edgar', 'Henrique', 'Bruno', 'Flavio', 'Leticinha', 'Isaque', 'Prof Marcelo', 'Prof Marcos', 'Prof Juliana'].map((name, index) => (
                                <Text key={index} style={styles.listItem}>
                                    <FontAwesome name="circle" size={8} color={index % 2 === 0 ? 'green' : 'red'} /> {name}
                                </Text>
                            ))}
                        </View>
                    </View>

                    <View style={styles.infoContainer}>
                        <View style={styles.infoBox}>
                            <Text style={styles.subheading}>Fellipe:</Text>
                            <Text style={styles.infoText}>Telefone: 9897-5678</Text>
                            <Text style={styles.infoText}>Responsável: Érika</Text>
                            <Text style={styles.infoText}>Escola: Alfredo</Text>
                            <Text style={styles.infoText}>Série: 8 A</Text>
                        </View>

                        <View style={styles.infoBox}>
                            <Text style={styles.subheading}>Micael:</Text>
                            <Text style={styles.infoText}>Telefone: 9317-5732</Text>
                            <Text style={styles.infoText}>Responsável: Raul</Text>
                            <Text style={styles.infoText}>Escola: Alfredo</Text>
                            <Text style={styles.infoText}>Série: 5 A</Text>
                        </View>
                    </View>
                </View>
            </Animated.View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        flex: 1,
    },
    navigationPanel: {
        height: screenHeight,
        backgroundColor: '#F6F6F6',
        padding: 16,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
        position: 'absolute',
        bottom: 0,
        left: screenWidth * 0.05, 
        right: screenWidth * 0.05, 
    },
    boxProximos: {
        padding: 16,
        backgroundColor: 'white',
        borderRadius: 20,
        elevation: 5,
        
    },
    infoBox: {
        padding: 16,
        backgroundColor: 'white',
        borderRadius: 20,
        elevation: 5,
        marginBottom: 10,
        
    },
    subheading: {
        fontSize: 16,
        fontFamily: 'Montserrat-Bold',
    },
    infoText: {
        fontSize: 14,
        marginVertical: 2,
        fontFamily: 'Montserrat-Medium',
    },
    Nomes: {
        padding: 16,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        elevation: 5,
        backgroundColor: 'white',
        
    },
    dragHandle: {
        width: 50,
        height: 4,
        backgroundColor: '#ccc',
        borderRadius: 3,
        alignSelf: 'center',
        margin: 1,
        bottom: 4,
    },
    header: {
        width: '100%',
        height: 110,
        backgroundColor: '#EFEDED',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 5,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
        
    },
    headerText: {
        fontSize: 18,
        marginRight: 165,
        marginTop: 25,
        fontFamily: 'Montserrat-Bold',
    },
    routeText: {
        fontSize: 18,
        fontFamily: 'Montserrat-Bold',
        textAlign: 'center',
    },
    highlight: {
        color: 'green',
    },
    timeText: {
        fontSize: 19,
        color: '#555',
        textAlign: 'center',
        fontFamily: 'Montserrat-Bold',
    },
    progressBarContainer: {
        width: '100%',
        height: 8,
        backgroundColor: '#e0e0e0',
        borderRadius: 4,
        marginVertical: 10,
        position: 'relative',
    },
    progressBar: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: '#e0e0e0',
        borderRadius: 4,
    },
    progress: {
        height: '100%',
        backgroundColor: 'yellow',
        borderRadius: 4,
    },
    progressIndicator: {
        position: 'absolute',
        top: -30,
        alignItems: 'center',
    },
    arrow: {
        width: 17,
        color: 'black',
        top: 28,
        right: 15,
    },
    progressText: {
        backgroundColor: 'yellow',
        paddingHorizontal: 5,
        paddingVertical: 2,
        borderRadius: 4,
        fontSize: 13,
        color: 'black',
        top: 34,
        right: 18,
        fontFamily: 'Montserrat-Bold',
    },
    detailsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 25,
    },
    nextContainer: {
        width: '45%',
    },
    infoContainer: {
        width: '45%',
        justifyContent: 'space-around',
        
    },
    subheading: {
        fontSize: 16,
        fontFamily: 'Montserrat-Bold',
    },
    listItem: {
        fontSize: 14,
        marginVertical: 2,
        fontFamily: 'Montserrat-Medium',
    },
    errorText: {
        fontSize: 18,
        color: 'red',
    },
});
