import {text,StyleSheet} from "react-native";

export default function ItemTask({ itemTask }) {
    return <Text style={styles.taskContainer}>{itemTask.text}</Text>;
}

const styles = StyleSheet.create({
    taskContainer: {
        backgroundColor: "red",
        padding: 20,
        margin: 4,
        borderRadius: 8,

    }
})
