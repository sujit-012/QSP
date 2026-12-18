package collections;

import java.util.Objects;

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
		if(initialCap < 0)
		{
			throw new IllegalArgumentException();
		}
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
	
	@Override
	public boolean addAll(CustomList<E> c) {
		if(c == null)
		{
			throw new NullPointerException();
		}
		if(c instanceof ListArray<E>)
		{
			ListArray<E> temp = (ListArray<E>) c;
			if(temp.size() == 0)
			{
				return false;
			}
			int tempSize = temp.size();
			
			for(int i = 0; i < tempSize; i++)
			{
				add(temp.get(i));
			}
			
			return true;
		}
			
		return false;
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
		
		if(c == null)
		{
			throw new NullPointerException();
		}
		
		if(c instanceof ListArray<E>)
		{
			ListArray<E> list = (ListArray<E>) c;
			if(list.size() == 0)
			{
				return false;
			}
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
			
			arr[size() - 1] = null;
			size--;
			return true;
		}
		
		return false;
	}
	
	@Override
	public boolean removeAll(CustomList<E> c) {
		if(c == null)
		{
			throw new NullPointerException();
		}
		if(c instanceof ListArray<E>)
		{
			ListArray<E> list = (ListArray<E>)c;
			
			boolean[] check = new boolean[size()];
			int count = 0;
			
			for(int i = 0; i < size(); i++)
			{
				for(int j = 0; j < list.size(); j++)
				{
					if(Objects.equals(list.get(j), arr[i]) && check[i] == false)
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
				
				for(int i = 0; i < size(); i++)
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
	    if(c == null)
	    {
	        throw new NullPointerException();
	    }

	    if(c instanceof ListArray<E>)
	    {
	        ListArray<E> list = (ListArray<E>) c;

	        if(list.size() == 0)
	        {
	            if(size == 0)
	            {
	                return false;
	            }
	            else
	            {
	                arr = new Object[0];
	                size = 0;
	                return true;
	            }
	        }

	        boolean[] check = new boolean[size()];
	        int count = 0;

	        for(int i = 0; i < size(); i++)
	        {
	            for(int j = 0; j < list.size(); j++)
	            {
	                if(Objects.equals(list.get(j), arr[i]) && check[i] == false)
	                {
	                    check[i] = true;
	                    count++;
	                }
	            }
	        }

	        if(count == size())
	        {
	            return false;
	        }

	        if(count > 0)
	        {
	            Object[] newArray = new Object[count];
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
	            arr = new Object[0];
	            size = 0;
	            return true;
	        }
	    }

	    return false;
	}
	
	@Override
	public void clear() {
		arr = new Object[arr.length];
		size = 0;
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
	
	
	public int indexOf(Object o) {
		for(int i = 0; i < this.size(); i++)
		{
			if(Objects.equals(o, arr[i]))
			{
				return i;
			}
		}			
		return -1;
	}
	
	public int lastIndexOf(Object o)
	{
		for(int i = size() - 1; i >= 0; i--)
		{
			if(Objects.equals(o, arr[i])) {
				return i;
			}
		}
		
		return -1;
	}
	
	@SuppressWarnings("unused")
	@Override
	public CustomList<E> subList(int fromIndex, int toIndex) {
		if(fromIndex > toIndex)
		{
			throw new IllegalArgumentException();
		}
		if(fromIndex < 0 || toIndex > size() || fromIndex > size() )
		{
			throw new IndexOutOfBoundsException();
		}
		
		CustomList<E> list = new ListArray<E>();
		
		for(int i = fromIndex; i < toIndex; i++)
		{
			list.add(this.get(i));
		}
		
		return list;
	}
	
	@Override
	public boolean contains(Object o) {
		return indexOf(o) != -1;
	}

	@Override
	public boolean containsAll(CustomList<E> c) {
		if(c == null)
		{
			throw new NullPointerException();
		}
		if(c instanceof ListArray<E>)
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
		if(size() == 0)
		{
			return "[]";
		}
		
		StringBuilder sb = new StringBuilder();
		
		sb.append("[");
		
		for(int i = 0; i < size(); i++)
		{
			sb.append(arr[i]);
			
			if(i < size() - 1)
			{
				sb.append(", ");
			}
		}
		
		sb.append("]");
		return sb.toString();
	}
	
	@Override
	public Object[] toArray() {
		Object[] temp = new Object[size()];
		
		for(int i = 0; i < temp.length; i++)
		{
			temp[i] = arr[i];
		}
		
		return temp;
	}
	
	@Override
	public boolean equals(Object obj) {
		if(obj != null && obj instanceof ListArray)
		{
			ListArray<E> list = (ListArray<E>) obj;
			if(list.size() == size())
			{
				for(int i = 0; i < size(); i++)
				{
					if(!Objects.equals(list.get(i), arr[i]))
					{
						return false;
					}
				}
				
				return true;
			}
						
		}
		return false;
	}
	
	@Override
	public int hashCode() {
		return Objects.hash(toArray());
	}
	
	private void grow()
	{
		Object[] temp;
		if(arr.length <= 1)
		{
			temp = new Object[(int) (2 * growth)];
		}
		else
		{
			temp = new Object[(int) (arr.length * growth)];
		}
		
		
		for(int i = 0; i < arr.length; i++)
		{
			temp[i] = arr[i];
		}
		
		arr = temp;
	}
	
	@SuppressWarnings("unused")
	@Override
	public CustomList<E> reversed() {
		if(this == null)
		{
			throw new NullPointerException();
		}
		
		CustomList<E> list = new ListArray<E>();
		
		for(int i = size() - 1; i >= 0; i--)
		{
			 list.add(get(i));
		}
		
		return list;
		
	}
	
}