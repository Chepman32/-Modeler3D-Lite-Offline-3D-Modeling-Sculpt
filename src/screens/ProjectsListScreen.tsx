import React, {useEffect} from 'react';
import {View, Text, StyleSheet, FlatList, SafeAreaView} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import {useProjectStore} from '../stores/projectStore';
import {useTheme} from '../hooks/useTheme';
import {Button} from '../components/Button';
import {ProjectCard} from '../components/ProjectCard';

type Props = NativeStackScreenProps<RootStackParamList, 'ProjectsList'>;

export default function ProjectsListScreen({navigation}: Props) {
  const theme = useTheme();
  const {projects, loadProjects, createProject, setCurrentProject} = useProjectStore();

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreateProject = async () => {
    const project = await createProject(`Project ${projects.length + 1}`);
    setCurrentProject(project);
    navigation.navigate('Viewport', {project});
  };

  const handleProjectPress = (project: any) => {
    setCurrentProject(project);
    navigation.navigate('Viewport', {project});
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.header}>
        <Text style={[theme.typography.largeTitle, {color: theme.colors.text}]}>Projects</Text>
        <Button title="Settings" variant="ghost" onPress={() => navigation.navigate('Settings')} />
      </View>

      <FlatList
        data={projects}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <ProjectCard project={item} onPress={() => handleProjectPress(item)} />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[theme.typography.body, {color: theme.colors.textSecondary}]}>
              No projects yet
            </Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <Button title="New Project" onPress={handleCreateProject} size="large" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 8,
  },
  list: {
    padding: 16,
    paddingTop: 0,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  footer: {
    padding: 16,
    paddingBottom: 32,
  },
});
