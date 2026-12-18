package collections;

import java.util.*;

public interface CustomList<E> {
	boolean add(E ele);
	
	boolean addAll(CustomList<E> c);
	
	void add(int index, E ele);
	
	boolean addAll(int index, CustomList<E> c);
	
	default void addFirst(E ele)
	{
		this.add(0, ele);
	}
	
	default void addLast(E ele)
	{
		this.add(size(), ele);
	}
	
	boolean remove(Object o);
	
	boolean removeAll(CustomList<E> c);
	
	boolean retainAll(CustomList<E> c);
	
	void clear();
	
	E remove(int index);
	
	default E removeFirst() {
		
		if(size() == 0)
		{
			throw new NoSuchElementException();
		}
		
		return this.remove(0);
	}
	
	default E removeLast() {
		if(size() == 0)
		{
			throw new NoSuchElementException();
		}
		
		return this.remove(size() - 1);
	}
	
	boolean contains(Object o);
	
	boolean containsAll(CustomList<E> c);
	
	int indexOf(Object o);
	
	int lastIndexOf(Object o);
	
	E get(int index);
	
	default E getFirst()
	{
		if(size() == 0)
		{
			throw new NoSuchElementException();
		}
		
		return this.get(0);
	}
	
	default E getLast()
	{
		if(size() == 0)
		{
			throw new NoSuchElementException();
		}
		
		return this.get(size() - 1);
	}
	
	CustomList<E> subList(int fromIndex, int toIndex);
	
	int size();
	
	boolean isEmpty();
	
	Object[] toArray();

	boolean equals(Object o);
	
	int hashCode();
	
	String toString();
	
	CustomList<E> reversed();
}
