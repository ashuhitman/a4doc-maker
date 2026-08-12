// Image Grid Preview Component
import { useAppSelector } from "../../app/hooks";

function ImageGridPreview() {
    const { grid } = useAppSelector((state) => state.imageGrid);

    const totalCells = grid.rows * grid.columns;

    return (
        <div
            className="grid w-full overflow-hidden border border-slate-400"
            style={{
                gridTemplateColumns: `repeat(${grid.columns}, minmax(0, 1fr))`,
            }}
        >
            {Array.from({ length: totalCells }).map((_, index) => (
                <div
                    key={index}
                    className="flex aspect-square items-center justify-center border border-slate-300 bg-slate-50"
                >
                    <span className="text-[9px] text-slate-300">
                        Image {index + 1}
                    </span>
                </div>
            ))}
        </div>
    );
}

export default ImageGridPreview;