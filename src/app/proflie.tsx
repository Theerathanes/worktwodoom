import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function profile() {
    return (
        <View style={styles.container}>
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>ส</Text>
            </View>
            <Text style={styles.name}>สมชาย ใจดี</Text>
            <Text style={styles.major}>เทคโนโลยีสารสนเทศ ปวส.1</Text>
            <View style={styles.stats}>
                <View style={styles.stat}>
                    <Text style={styles.statNumber}>12</Text>
                    <Text style={styles.statLabel}>งานที่ส่ง</Text>
                </View>
                <View style={styles.stat}>
                    <Text style={styles.statNumber}>3.5</Text>
                    <Text style={styles.statLabel}>เกรดเฉลี่ย</Text>
                </View>
                <View style={styles.stat}>
                    <Text style={styles.statNumber}>95%</Text>
                    <Text style={styles.statLabel}>เข้าเรียน</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        paddingTop: 40,
        backgroundColor: "#f8fafc"
    },
    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: "#00643D",
        alignItems: "center",
        justifyContent: "center"

    },
    avatarText: {
        fontWeight: "bold",
        fontSize: 35    
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 14
    },
    major: {
        color: "#00643D",
        marginTop: 14
    },
    stats: {
        flexDirection: "row",
        gap: 12,
        marginTop: 28
    },
    stat: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
        width: 100
    },
    statNumber: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#00643D"
    },
    statLabel: {
        color: "#00643D",

    }

})