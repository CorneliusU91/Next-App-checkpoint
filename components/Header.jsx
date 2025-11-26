import Link from "next/link";


const Header = () => {
    return (
        <nav className="header-nav flex  justify-center mb-8 space-x-8 text-lg font-medium   text-gray-600 dark:text-gray-300">
            <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/contact">contact</Link></li>
            </ul>
        </nav>
    );
}

export default Header;