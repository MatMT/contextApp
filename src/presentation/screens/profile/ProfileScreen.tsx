import { Pressable, Text, View } from 'react-native';
import { styles } from '../../../config';
import { useProfileStore } from '../../store/profile-store';
import { useCounterStore } from '../../store/counter-store';

export const ProfileScreen = () => {
  const count = useCounterStore(state => state.count);
  const name = useProfileStore(state => state.name);
  const email = useProfileStore(state => state.email);
  const changeProfile = useProfileStore(state => state.changeProfile);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ProfileScreen</Text>
      <Text>{name}</Text>
      <Text>{email}</Text>
      <Text>{count}</Text>

      {/* <Pressable
        style={styles.primaryButton}
        onPress={() => useProfileStore.setState({ name: 'Oscar López' })}
      >
        <Text>Change Name</Text>
      </Pressable>

      <Pressable
        style={styles.primaryButton}
        onPress={() => useProfileStore.setState({ email: 'oscar@email.com' })}
      >
        <Text>Change Email</Text>
      </Pressable> */}

      <Pressable style={styles.primaryButton} 
        onPress={() => changeProfile('Saraí','sarai@email.com')}
      >
        <Text>Change User Data</Text>
      </Pressable>
    </View>
  );
};
