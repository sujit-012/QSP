package collections;

import java.util.Arrays;

public class ListArray<E> implements CustomList<E> {
	
	private Object[] arr;
	
	private int size;
	
	private int initialCap = 10;
	
	private double grow = 1.5;
	
	public ListArray()
	{
		arr = new Object[initialCap];
	}
	
	public ListArray(int initialCap)
	{
		arr = new Object[initialCap];
	}
	
	private void grow()
	{
		Object [] temp = new Object[(int) (arr.length * grow)];
		
		for(int i = 0; i < arr.length; i++)
		{
			temp[i] = arr[i];
		}
		
		arr = temp;
	}
	
	@Override
	public boolean add(E ele) {
		if(size < arr.length)
		{
			arr[size++] = ele;
		}
		else
		{
			grow();
			arr[size++] = ele;
		}
		
		return true;
	}
	
	public String toString()
	{
		return Arrays.toString(arr);
	}
	
	
	public int size()
	{
		return size;
	}
	
	public boolean isEmpty()
	{
		return size == 0;
	}
	
	public E get(int index)
	{
		if(index < 0 || index >= size) 
		{
			throw new IndexOutOfBoundsException();
		}
		
		return (E) arr[index];
	}
	
	public void clear()
	{
		Object[] temp = new Object[arr.length];
		
		arr = temp;
	}
	
	@Override
	public boolean addAll(CustomList<E> c) {
		if(c != null)
		{
			if(c instanceof ListArray<E>)
			{
				ListArray<E> temp = new ListArray<E>();
				
				for(int i = 0; i < temp.size(); i++)
				{
					add(temp.get(i));
				}
				
				return true;
			}
		}
		
		return false;
	}
}
