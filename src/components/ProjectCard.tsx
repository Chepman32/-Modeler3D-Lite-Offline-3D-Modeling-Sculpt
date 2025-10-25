import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {Card} from './Card';
import {Project} from '../types';
import {useTheme} from '../hooks/useTheme';

interface ProjectCardProps {
  project: Project;
  onPress: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({project, onPress}) => {
  const theme = useTheme();

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.thumbnail}>
        {project.thumbnail ? (
          <Image source={{uri: project.thumbnail}} style={styles.image} />
        ) : (
          <View style={[styles.placeholder, {backgroundColor: theme.colors.backgroundTertiary}]}>
            <Text style={{color: theme.colors.textTertiary}}>No Preview</Text>
          </View>
        )}
      </View>
      <View style={styles.info}>
        <Text style={[theme.typography.headline, {color: theme.colors.text}]}>{project.name}</Text>
        <Text style={[theme.typography.caption1, {color: theme.colors.textSecondary}]}>
          {new Date(project.updatedAt).toLocaleDateString()}
        </Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  thumbnail: {
    width: '100%',
    height: 180,
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  placeholder: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    gap: 4,
  },
});
