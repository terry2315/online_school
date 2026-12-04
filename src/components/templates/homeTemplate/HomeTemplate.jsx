import styles from './HomeTemplate.module.scss';
import { Header } from '../../organisms/header/Header';
import { BannerHome } from '../../organisms/main/BannerHome';
import { Footer } from '../../organisms/footer/Footer'

export const HomeTemplate = () => {
    return (
        <div className={styles.homeTemplate}>
            <Header />
            <BannerHome />
            <Footer />
        </div>
    )
}
