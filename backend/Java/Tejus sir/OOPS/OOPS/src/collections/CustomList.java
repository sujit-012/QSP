package collections;

public interface CustomList<E> {
	boolean add(E ele);
	
	boolean addAll(CustomList<E> c);
//	
//	void add(int index, CustomList<E> c);
//	
//	boolean addAll(int index, CustomList<E> c);
//	
//	boolean remove(Object o);
//	
//	boolean removeAll(CustomList<E> c);
//	
//	boolean retainAll(CustomList<E> c);
//	
	void clear();
//	
//	E remove(int index);
//	
//	boolean contains(Object o);
//	
//	boolean containsAll(CustomList<E> c);
//	
//	int indexOf(Object o);
//	
	E get(int index);
//	
	int size();
//	
	boolean isEmpty();
//	
//	Object[] toArray();
//	
//	boolean equals(Object o);
//	
//	int hashcode();
}
