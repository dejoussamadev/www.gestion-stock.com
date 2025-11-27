export interface User{
  userId? : number;
  cin? : number;
  fullName? : string;
  email? : string;
  password? : string;
  age? : number;
  role? : string;
  authorities? : [
    {
      authority : string
    }
  ]
}
