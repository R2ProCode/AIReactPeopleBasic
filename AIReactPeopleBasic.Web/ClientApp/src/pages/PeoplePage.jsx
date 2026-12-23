import { Link } from 'react-router-dom';
import PeopleIcon from '../components/PeopleIcon';

export default function PeoplePage({ people, onDelete, onClear }) {
  return (
    <>
      <div className="page-heading">
        <div className="eyebrow">DIRECTORY</div>
        <h1>People list</h1>
        <p>View and remove people from your current list.</p>
      </div>
      <section className="card directory-card">
        <div className="directory-heading">
          <div className="directory-title">
            <h2>People</h2>
            <span className="count">{people.length}</span>
          </div>
          <div className="actions">
            <Link className="primary" to="/add">+ Add person</Link>
            <button className="clear" type="button" onClick={onClear} disabled={!people.length}>Clear all</button>
          </div>
        </div>
        {people.length ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>First name</th><th>Last name</th><th>Age</th><th>Action</th></tr></thead>
              <tbody>{people.map(person => (
                <tr key={person.id}>
                  <td>{person.firstName}</td><td>{person.lastName}</td><td>{person.age}</td>
                  <td><button className="clear" type="button" onClick={() => onDelete(person.id)} aria-label={`Delete ${person.firstName} ${person.lastName}`}>Delete</button></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : (
          <div className="empty">
            <div className="empty-icon"><PeopleIcon /></div>
            <p>No people added yet, add some people</p>
          </div>
        )}
      </section>
    </>
  );
}
