import express, { Request, Response } from 'express';
import 'dotenv/config';
import jwt from 'jsonwebtoken'

const app = express();
app.use(express.json());

const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

interface UserData {
  name: string,
  password: string
}

app.get('/auth', (req: Request, res: Response) => {
  const { name, password } = req.body as UserData;

  res.json( {'token': jwt.sign( { name: name, password: password }, process.env.TOKEN_SECRET!, { expiresIn: '1h' } ) } );
  //const authHeader = req.header('authorization');
  // if(authHeader === undefined) res.sendStatus(403);

  // const authParts = authHeader!.split(' ');
  // if(authParts?.length < 2) res.sendStatus(401);
  // if(authParts[0]?.toLowerCase() !== "bearer: ") res.sendStatus(401);
  
  // const token = authParts[1];


  // const token2 = jwt.sign({ userId: user._id }, process.env.TOKEN_SECRET, { expiresIn: '1h' });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});