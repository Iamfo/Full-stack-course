const Data = ({title, body, userid}) => {
    return(
        <>
          <h2>{title}</h2>
          <p>{body}</p>
          <p>{userid}</p>
        </>
    )
};

export default Data