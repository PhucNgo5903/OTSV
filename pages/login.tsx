import Layout from '../components/Layout';
import { useAppDispatch } from '../store/hooks';
import { login } from '../slices/authSlice';
import { v4 as uuid } from 'uuid';


export default function Login() {
const dispatch = useAppDispatch();
return (
<Layout>
<h2>Đăng nhập (mock)</h2>
<button onClick={() => dispatch(login({ id: uuid(), name: 'Sinh viên A' }))}>Đăng nhập bằng mock</button>
</Layout>
);
}