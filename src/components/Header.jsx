import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';

export default function Header() {
    return (
        <header>
            <nav>
                <ul>
                    <li><a href="/"><HomeRoundedIcon /></a></li>
                    <li><a href="/about"><InfoRoundedIcon /></a></li>
                    <li><a href="/settings"><SettingsRoundedIcon /></a></li>
                </ul>
            </nav>
        </header>
    )
}