import ErrorPage from '../assets/error-page.png';
export default function PageNotFound() {
    return (
        <section className="error-page">
            <img src={ErrorPage} alt="404 page not found" />
        </section>
    )
}