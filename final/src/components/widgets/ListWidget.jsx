import ListContent from '../list/ListContent';


const ListWidget = ({ listId }) => {
    return (
        <div>
            <ListContent listId={listId} />
        </div>
    );
}

export default ListWidget;