export function MetricCard({ title, value, description }: { title: string; value: number | string; description: string }) {
    return (
        <div className="metric-card">
            <p className="card-title">{title}</p>
            <p className="card-value">{value}</p>
            <p className="card-description">{description}</p>
        </div>
    );
}