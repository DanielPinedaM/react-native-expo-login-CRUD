export interface UserName {
  title: string;
  first: string;
  last: string;
}

export interface UserLocation {
  street: string;
  city: string;
  state: string;
  zip: number;
}

export interface UserPicture {
  large: string;
  medium: string;
  thumbnail: string;
}

export interface User {
  gender: string;
  name: UserName;
  location: UserLocation;
  email: string;
  username: string;
  password: string;
  salt: string;
  md5: string;
  sha1: string;
  sha256: string;
  registered: number;
  dob: number;
  phone: string;
  cell: string;
  picture: UserPicture;
}

export interface RandomUserResult {
  user: User;
}

export interface RandomUserResponse {
  results: RandomUserResult[];
  nationality: string;
  seed: string;
  version: string;
}

export interface UserFormValues {
  first: string;
  last: string;
  username: string;
  email: string;
}
