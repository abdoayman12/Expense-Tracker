import { useExpenseContext } from "../../context/ExpenseContext/useExpenseContext";

function PopupDelet({
    id,
    funSet,
}: {
    id: string;
    funSet: (value: boolean) => void;
}) {
    function handleClose(): void {
        funSet(false);
    }
    const { dispath } = useExpenseContext();
    return (
        <div className="card_Delete">
            <div className="header">
                <div className="content">
                    <span className="title">
                        هل انت متاكد من رغبتك فى حذف المصروف
                    </span>
                    <p className="message">
                        لا يمكنك التراجع عن الحذف فى حال اختيار زر الحذف
                    </p>
                </div>
                <div className="actions">
                    <button
                        className="desactivate"
                        type="button"
                        onClick={() => {
                            dispath({ type: "DElETE_EXPENSE", payloud: id });
                            handleClose();
                        }}
                    >
                        نعم قم بالحذف
                    </button>
                    <button
                        className="cancel"
                        type="button"
                        onClick={handleClose}
                    >
                        اغلاق
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PopupDelet;
