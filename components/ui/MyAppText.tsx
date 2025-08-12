// MyAppText.js
import React from 'react';
import { StyleSheet, Text } from 'react-native';

const MyAppText = (props: any) => {
	return (
		<Text style={[styles.defaultFont, props.style]}>{props.children}</Text>
	);
};

const styles = StyleSheet.create({
	defaultFont: {
		fontFamily: 'GillSans',
	},
});

export default MyAppText;
