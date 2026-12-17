package collections;

import java.util.Arrays;

public class ListArray<E> implements CustomList<E> {
	
	private Object[] arr;
	private int size;
	private int initialCap = 10;
	private double growth = 1.5;
	
	public ListArray()
	{
		arr = new Object[initialCap];
	}
	
	public ListArray(int initialCap)
	{
		arr = new Object[initialCap];
	}
	
	public boolean add(E ele)
	{
		if(size() == arr.length)
		{
			grow();
		}
		
		arr[size++] = ele;
		return true;
	}
	
	private void grow()
	{
		Object[] temp = new Object[(int) (arr.length * growth)];
		
		for(int i = 0; i < arr.length; i++)
		{
			temp[i] = arr[i];
		}
		
		arr = temp;
	}
	
	@Override
	public boolean addAll(CustomList<E> c) {
		if(c != null && c instanceof ListArray<E>)
		{
			ListArray<E> temp = (ListArray<E>) c;
			
			for(int i = 0; i < temp.size(); i++)
			{
				add(temp.get(i));
			}
			
			return true;
		}
			
		return false;
	}
	
	@Override
	public void clear() {
		arr = new Object[arr.length];
		size = 0;
	}
	
	
	@SuppressWarnings("unchecked")
	@Override
	public E get(int index) {
		if(index < 0 || index >= size())
		{
			throw new IndexOutOfBoundsException();
		}
		
		return (E) arr[index];
	}
	
	@Override
	public boolean isEmpty() {
		return size == 0;
	}
	
	@Override
	public int size() {
		return size;
	}
	
	
	@Override
	public void add(int index, E ele) {
		if(index < 0 || index > size())
		{
			throw new IndexOutOfBoundsException();
		}
		
		if(size() == arr.length)
		{
			grow();
		}
		
		for(int i = size(); i > index; i--)
		{
			arr[i] = arr[i - 1];
		}
		
		arr[index] = ele;
		size++;
		
	}
	
	@Override
	public boolean addAll(int index, CustomList<E> c) {
		if(index < 0 || index > size)
		{
			throw new IndexOutOfBoundsException();
		}
		
		if(c != null && c instanceof ListArray<E>)
		{
			ListArray<E> list = (ListArray<E>) c;
			Object[] temp = new Object[this.size() + list.size()];
			
			for(int i = 0; i < temp.length; i++)
			{
				if(i < index)
				{
					temp[i] = arr[i];
				}
				else if(i - index < list.size())
				{
					temp[i] = list.get(i - index);
				}
				else
				{
					temp[i] = arr[i - list.size()];
				}
			}
			
			size = temp.length;
			arr = temp;
			return true;
		}
		
		return false;
	}
	
	@Override
	public boolean remove(Object o) {
		int index = indexOf(o);
		
		if(index >= 0)
		{
			for(int i = index; i < size() - 1; i++)
			{
				arr[i] = arr[i + 1];
			}
			
			arr[index] = null;
			size--;
			return true;
		}
		
		return false;
	}
	
	public int indexOf(Object o) {
		if(o != null)
		{
			for(int i = 0; i < this.size(); i++)
			{
				if(o.equals(arr[i]))
				{
					return i;
				}
			}
		}
		return -1;
	}
	
	@Override
	public boolean removeAll(CustomList<E> c) {
		if(c != null && c instanceof ListArray<E>)
		{
			ListArray<E> list = (ListArray<E>)c;
			
			boolean[] check = new boolean[arr.length];
			int count = 0;
			
			for(int i = 0; i < size(); i++)
			{
				for(int j = 0; j < list.size(); j++)
				{
					if(arr[i].equals(list.get(j)))
					{
						count++;
						check[i] = true;
					}
				}
			}
			
			if(count > 0)
			{
				Object[] newArray = new Object[size()  - count];
				int index = 0;
				
				for(int i = 0; i < arr.length; i++)
				{
					if(!check[i])
					{
						newArray[index++] = arr[i];
					}
				}
				
				size = newArray.length;
				arr = newArray;
				
				return true;
			}
			else
			{
				return false;
			}
		}
		
		return false;
	}
	
	public boolean retainAll(CustomList<E> c)
	{
		if(c != null && c instanceof ListArray<E>)
		{
			ListArray<E> list = (ListArray<E>) c;
			boolean [] check = new boolean[size()];
			int count = 0;
			
			for(int i = 0; i < size(); i++)
			{
				for(int j = 0; j < list.size(); j++)
				{
					if(arr[i].equals(list.get(j)))
					{
						check[i] = true;
						count++;
					}
				}
			}
			
			if(count > 0)
			{
				Object [] newArray = new Object[count];
				int index = 0;
				
				for(int i = 0; i < size(); i++)
				{
					if(check[i])
					{
						
						newArray[index++] = arr[i];
					}
				}
				
				size = count;
				arr = newArray;
				return true;
			}
			else
			{
				return false;
			}
			
			
		}
		return false;
	}
	
	public E remove(int index)
	{
		if(index < 0 || index >= size())
		{
			throw new IndexOutOfBoundsException();
		}
		
		@SuppressWarnings("unchecked")
		E ele = (E) arr[index];
		for(int i = index; i < size() - 1; i++)
		{
			arr[i] = arr[i + 1];
		}
		
		arr[size() - 1] = null;
		size--;
		
		return ele;
	
	}
	
	
@Override
public boolean contains(Object o) {
	return indexOf(o) != -1;
}

	@Override
	public boolean containsAll(CustomList<E> c) {
		if(c != null && c instanceof ListArray<E>)
		{
			ListArray<E> list = (ListArray<E>) c;
			
			for(int i = 0; i < list.size(); i++)
			{
				if(indexOf(list.get(i)) == -1)
				{
					return false;
				}
			}
			
			return true;
		}
		
		return false;
	}
	
	public String toString()
	{
		return Arrays.toString(arr);
	}
}
