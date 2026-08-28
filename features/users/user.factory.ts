import type { User, UserFormValues } from '@/features/users/user.interface';

const EMPTY_USER_PICTURE = 'https://randomuser.me/api/portraits/lego/1.jpg';

export const buildUser = (values: UserFormValues): User => ({
  gender: '',
  name: { title: '', first: values.first, last: values.last },
  location: { street: '', city: '', state: '', zip: 0 },
  email: values.email,
  username: values.username,
  password: '',
  salt: '',
  md5: '',
  sha1: '',
  sha256: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  registered: 0,
  dob: 0,
  phone: '',
  cell: '',
  picture: {
    large: EMPTY_USER_PICTURE,
    medium: EMPTY_USER_PICTURE,
    thumbnail: EMPTY_USER_PICTURE,
  },
});

export const applyFormValues = (user: User, values: UserFormValues): User => ({
  ...user,
  name: { ...user.name, first: values.first, last: values.last },
  username: values.username,
  email: values.email,
});
