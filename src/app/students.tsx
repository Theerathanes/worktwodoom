import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import StudentCard from '@/components/StudentCard'
import { Student } from '@/type'

const students: Student[] = [
    { id: 1, name: "สมชาย ใจดี", age: 17, major: "เทคโนโลยีสารสนเทศ" },
    { id: 2, name: "สมหญิง รักเรียน", age: 18, major: "เทคโนโลยีสารสนเทศ" },
        { id: 3, name: "สมศักดิ์ มานะ", age: 17, major: "ช่างอิเล็กทรอนิกส์" },
]

export default function StudentProps() {
    return (
        <FlatList
            data={students}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => <StudentCard student={item} />}
        />
  )
}

const styles = StyleSheet.create({
    list: { padding: 16, gap: 12 },
})